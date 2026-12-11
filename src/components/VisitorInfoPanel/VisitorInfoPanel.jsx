import React, { useEffect, useState } from "react";
import "./VisitorInfoPanel.css";

const getBrowserName = () => {
  const userAgent = navigator.userAgent;
  const browsers = [
    { pattern: /Edg\//, name: "Microsoft Edge" },
    { pattern: /OPR\//, name: "Opera" },
    { pattern: /Firefox\//, name: "Mozilla Firefox" },
    { pattern: /Chrome\//, name: "Google Chrome" },
    { pattern: /Safari\//, name: "Safari" },
  ];
  const browser = browsers.find(({ pattern }) => pattern.test(userAgent));

  return browser?.name || "Unknown browser";
};

const getBrowserVersion = () => {
  const userAgent = navigator.userAgent;
  const versionPatterns = [
    /Edg\/([\d.]+)/,
    /OPR\/([\d.]+)/,
    /Firefox\/([\d.]+)/,
    /Chrome\/([\d.]+)/,
    /Version\/([\d.]+).*Safari/,
  ];
  const match = versionPatterns
    .map((pattern) => userAgent.match(pattern))
    .find(Boolean);

  return match?.[1] || "";
};

const getOperatingSystem = () => {
  const userAgent = navigator.userAgent;

  if (/Windows NT/i.test(userAgent)) return "Windows";
  if (/Android/i.test(userAgent)) return "Android";
  if (/iPhone|iPad|iPod/i.test(userAgent)) return "iOS";
  if (/Mac OS X/i.test(userAgent)) return "macOS";
  if (/Linux/i.test(userAgent)) return "Linux";

  return navigator.platform || "Unknown";
};

const getDeviceType = () => {
  const userAgent = navigator.userAgent;

  if (/iPad|Tablet/i.test(userAgent)) return "Tablet";
  if (/Mobi|Android|iPhone|iPod/i.test(userAgent)) return "Mobile";

  return "Desktop";
};

const getConnection = () =>
  navigator.connection ||
  navigator.mozConnection ||
  navigator.webkitConnection;

const getViewport = () => ({
  width: window.innerWidth,
  height: window.innerHeight,
});

const formatValue = (value) => value || "Not available";

const isPrivateLanAddress = (address) => {
  const ipv4Match = address.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);

  if (ipv4Match) {
    const octets = ipv4Match.slice(1).map(Number);
    const [first, second] = octets;

    return (
      octets.every((octet) => octet >= 0 && octet <= 255) &&
      (first === 10 ||
        (first === 192 && second === 168) ||
        (first === 172 && second >= 16 && second <= 31) ||
        (first === 169 && second === 254))
    );
  }

  const ipv6 = address.toLowerCase();
  return /^f[cd][0-9a-f]:/.test(ipv6) || /^fe[89ab][0-9a-f]:/.test(ipv6);
};

const VisitorInfoPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [ipInfo, setIpInfo] = useState(null);
  const [localIp, setLocalIp] = useState("");
  const [isDetectingLocalIp, setIsDetectingLocalIp] = useState(false);
  const [localIpNote, setLocalIpNote] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [viewport, setViewport] = useState(getViewport);
  const connection = getConnection();
  const browserVersion = getBrowserVersion();
  const browserInfo = `${getBrowserName()}${browserVersion ? ` v${browserVersion}` : ""}`;
  const location = [ipInfo?.city, ipInfo?.region, ipInfo?.country]
    .filter(Boolean)
    .join(", ");
  const organization = ipInfo?.connection?.isp || ipInfo?.connection?.org;

  const detectLocalIp = () => {
    const PeerConnection = window.RTCPeerConnection;

    if (!PeerConnection) {
      setLocalIpNote("This browser does not support local network detection.");
      return;
    }

    setLocalIp("");
    setLocalIpNote("");
    setIsDetectingLocalIp(true);

    let peerConnection;
    let timeoutId;
    let isFinished = false;
    const addresses = new Set();

    const finishDetection = () => {
      if (isFinished) return;

      isFinished = true;
      window.clearTimeout(timeoutId);
      peerConnection?.close();
      setIsDetectingLocalIp(false);

      if (addresses.size > 0) {
        setLocalIp(Array.from(addresses).join(", "));
        setLocalIpNote("");
      } else {
        setLocalIpNote(
          "Your browser hides local IP addresses. This is a browser privacy restriction."
        );
      }
    };

    try {
      peerConnection = new PeerConnection({ iceServers: [] });
      peerConnection.createDataChannel("local-ip-check");
      peerConnection.onicecandidate = (event) => {
        if (!event.candidate) {
          finishDetection();
          return;
        }

        const candidateAddress = event.candidate.candidate.split(/\s+/)[4];
        if (candidateAddress && isPrivateLanAddress(candidateAddress)) {
          addresses.add(candidateAddress);
        }
      };

      timeoutId = window.setTimeout(finishDetection, 4000);
      peerConnection
        .createOffer()
        .then((offer) => peerConnection.setLocalDescription(offer))
        .catch((detectionError) => {
          if (!isFinished) {
            isFinished = true;
            console.error("Local network information error:", detectionError);
            window.clearTimeout(timeoutId);
            peerConnection.close();
            setIsDetectingLocalIp(false);
            setLocalIpNote("Local IP detection failed in this browser.");
          }
        });
    } catch (detectionError) {
      isFinished = true;
      console.error("Local network information error:", detectionError);
      window.clearTimeout(timeoutId);
      peerConnection?.close();
      setIsDetectingLocalIp(false);
      setLocalIpNote("Local IP detection failed in this browser.");
    }
  };

  useEffect(() => {
    const updateViewport = () => setViewport(getViewport());

    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const controller = new AbortController();
    setIsLoading(true);
    setError("");
    setMessage("");

    const loadNetworkInfo = async () => {
      try {
        const response = await fetch("https://ipwho.is/", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Network lookup failed with status ${response.status}`);
        }

        const data = await response.json();

        if (!data.success || !data.ip) {
          throw new Error(data.message || "Network lookup returned no IP address");
        }

        setIpInfo(data);
      } catch (lookupError) {
        if (lookupError.name !== "AbortError") {
          console.error("Visitor network information error:", lookupError);
          setError("Network details could not be loaded. Check your connection and try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadNetworkInfo();
    return () => controller.abort();
  }, [isOpen, refreshKey]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const copyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage(`${label} copied to clipboard.`);
    } catch (copyError) {
      console.error("Visitor information clipboard error:", copyError);
      setMessage("Clipboard access is unavailable in this browser.");
    }
  };

  const copyAll = () => {
    const rows = [
      ["Public IP", ipInfo?.ip],
      ["ISP", organization],
      ["ASN / Org", ipInfo?.connection?.asn || ipInfo?.connection?.org],
      ["Device local IP", localIp],
      ["Location", location],
      ["Timezone", ipInfo?.timezone?.id],
      ["Browser", browserInfo],
      ["Language", navigator.language],
      ["Network", navigator.onLine ? "Online" : "Offline"],
      ["Device", getDeviceType()],
      ["Operating system", getOperatingSystem()],
      ["Screen", `${window.screen.width} × ${window.screen.height}`],
      ["Viewport", `${viewport.width} × ${viewport.height}`],
    ];

    return copyText(
      rows.map(([label, value]) => `${label}: ${formatValue(value)}`).join("\n"),
      "Visitor information"
    );
  };

  return (
    <>
      <button
        type="button"
        className={`visitor-info-trigger${isOpen ? " is-active" : ""}`}
        aria-label="Open visitor network and device information"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.5 12h17M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </svg>
        <span className="visitor-info-trigger__tooltip" role="tooltip">
          Visitor Information
        </span>
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            className="visitor-info-backdrop"
            aria-label="Close visitor information panel"
            onClick={() => setIsOpen(false)}
          />
          <section
            className="visitor-info-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="visitor-info-title"
          >
            <header className="visitor-info-panel__header">
              <div className="visitor-info-panel__heading">
                <span className="visitor-info-panel__brand-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3.5 12h17M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
                  </svg>
                </span>
                <div>
                  <h2 id="visitor-info-title">Visitor Network &amp; Client Info</h2>
                  <p>Live connection, browser and device details</p>
                </div>
              </div>
              <div className="visitor-info-panel__controls">
                <button
                  type="button"
                  className="visitor-info-icon-button"
                  aria-label="Refresh network information"
                  title="Refresh network information"
                  onClick={() => setRefreshKey((key) => key + 1)}
                  disabled={isLoading}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 7v5h-5M4.9 9a7.5 7.5 0 0 1 12.5-2L20 12M4 17v-5h5m10.1 3a7.5 7.5 0 0 1-12.5 2L4 12" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="visitor-info-icon-button"
                  aria-label="Close visitor information panel"
                  onClick={() => setIsOpen(false)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
            </header>

            <div className="visitor-info-panel__body">
              <section className="visitor-info-section" aria-labelledby="visitor-network-title">
                <div className="visitor-info-section__heading">
                  <h3 id="visitor-network-title">IP &amp; network</h3>
                  <button
                    type="button"
                    className="visitor-info-copy-button"
                    disabled={!ipInfo?.ip}
                    onClick={() => copyText(ipInfo.ip, "Public IP")}
                  >
                    Copy IP
                  </button>
                </div>

                {isLoading && (
                  <p className="visitor-info-state" role="status">
                    <span className="visitor-info-spinner" />
                    {ipInfo ? "Refreshing network details…" : "Looking up public IP and provider…"}
                  </p>
                )}
                {error && (
                  <div className="visitor-info-error" role="alert">
                    <span>{error}</span>
                    <button type="button" onClick={() => setRefreshKey((key) => key + 1)}>
                      Retry
                    </button>
                  </div>
                )}

                <dl className="visitor-info-rows">
                  <div className="visitor-info-row visitor-info-row--highlight">
                    <dt>Public IP</dt>
                    <dd>{formatValue(ipInfo?.ip)}</dd>
                  </div>
                  <div className="visitor-info-row">
                    <dt>ISP</dt>
                    <dd>{formatValue(organization)}</dd>
                  </div>
                  <div className="visitor-info-row visitor-info-row--local">
                    <dt>Device local IP</dt>
                    <dd>
                      <span>
                        {isDetectingLocalIp
                          ? "Detecting…"
                          : formatValue(localIp || (localIpNote ? "Unavailable" : ""))}
                      </span>
                      <button
                        type="button"
                        onClick={detectLocalIp}
                        disabled={isDetectingLocalIp}
                      >
                        {isDetectingLocalIp ? "Checking" : localIp ? "Refresh" : "Detect"}
                      </button>
                    </dd>
                  </div>
                  <div className="visitor-info-row">
                    <dt>ASN / Org</dt>
                    <dd>
                      {formatValue(
                        [ipInfo?.connection?.asn, ipInfo?.connection?.org]
                          .filter(Boolean)
                          .join(" · ")
                      )}
                    </dd>
                  </div>
                  <div className="visitor-info-row">
                    <dt>Location</dt>
                    <dd>{formatValue(location)}</dd>
                  </div>
                  <div className="visitor-info-row">
                    <dt>Timezone</dt>
                    <dd>{formatValue(ipInfo?.timezone?.id)}</dd>
                  </div>
                  <div className="visitor-info-row">
                    <dt>Connection</dt>
                    <dd>
                      <span className={`visitor-info-status${navigator.onLine ? " is-online" : " is-offline"}`}>
                        <span />
                        {navigator.onLine ? "Online" : "Offline"}
                      </span>
                    </dd>
                  </div>
                  {connection && (
                    <div className="visitor-info-row">
                      <dt>Network quality</dt>
                      <dd>
                        {[connection.effectiveType, connection.downlink && `${connection.downlink} Mbps`]
                          .filter(Boolean)
                          .join(" · ") || "Not available"}
                      </dd>
                    </div>
                  )}
                </dl>
                {localIpNote && (
                  <p className="visitor-info-local-note" role="status">
                    {localIpNote} Detection runs in this tab only; no external STUN service is used.
                  </p>
                )}
              </section>

              <section className="visitor-info-section" aria-labelledby="visitor-browser-title">
                <div className="visitor-info-section__heading">
                  <h3 id="visitor-browser-title">Browser &amp; session</h3>
                </div>
                <dl className="visitor-info-rows">
                  <div className="visitor-info-row">
                    <dt>Browser</dt>
                    <dd>{browserInfo}</dd>
                  </div>
                  <div className="visitor-info-row">
                    <dt>Language</dt>
                    <dd>{formatValue(navigator.language)}</dd>
                  </div>
                  <div className="visitor-info-row">
                    <dt>Local timezone</dt>
                    <dd>{formatValue(Intl.DateTimeFormat().resolvedOptions().timeZone)}</dd>
                  </div>
                </dl>
              </section>

              <section className="visitor-info-section" aria-labelledby="visitor-device-title">
                <div className="visitor-info-section__heading">
                  <h3 id="visitor-device-title">Device &amp; display</h3>
                </div>
                <dl className="visitor-info-rows">
                  <div className="visitor-info-row">
                    <dt>Device type</dt>
                    <dd>{getDeviceType()}</dd>
                  </div>
                  <div className="visitor-info-row">
                    <dt>OS / platform</dt>
                    <dd>{getOperatingSystem()}</dd>
                  </div>
                  <div className="visitor-info-row">
                    <dt>Screen</dt>
                    <dd>{window.screen.width} × {window.screen.height} @ {window.devicePixelRatio || 1}x</dd>
                  </div>
                  <div className="visitor-info-row">
                    <dt>Viewport</dt>
                    <dd>{viewport.width} × {viewport.height}</dd>
                  </div>
                  <div className="visitor-info-row">
                    <dt>CPU / memory</dt>
                    <dd>
                      {navigator.hardwareConcurrency
                        ? `${navigator.hardwareConcurrency} cores`
                        : "CPU unavailable"}
                      {navigator.deviceMemory ? ` · ${navigator.deviceMemory} GB RAM` : ""}
                    </dd>
                  </div>
                  <div className="visitor-info-row">
                    <dt>Color scheme</dt>
                    <dd>{window.matchMedia("(prefers-color-scheme: dark)").matches ? "Dark" : "Light"}</dd>
                  </div>
                </dl>
              </section>
            </div>

            <footer className="visitor-info-panel__footer">
              <span>IP lookup via ipwho.is · requested only when opened</span>
              <button type="button" onClick={copyAll}>
                Copy all details
              </button>
            </footer>
            {message && (
              <p className="visitor-info-toast" role="status">
                {message}
              </p>
            )}
          </section>
        </>
      )}
    </>
  );
};

export default VisitorInfoPanel;
