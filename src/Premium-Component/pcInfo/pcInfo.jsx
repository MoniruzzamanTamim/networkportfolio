import React, { useState } from "react";
import "./pcinfo.css";

const DOWNLOAD_URL =
  "https://github.com/MoniruzzamanTamim/pcinformation/releases/download/v1.0.3/CPUZX-PY.exe";

const FEATURES = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "◈",
    accent: "var(--color-primary)",
    title: "System Dashboard",
    subtitle: "Real-time overview of CPU, Memory, Disk, Network & Top Processes",
    stats: [
      { label: "CPU Usage", value: "55.1%", sub: "Intel i5-6500 @ 3.20GHz", color: "var(--color-primary)", pct: 55 },
      { label: "Memory", value: "75.8%", sub: "10.52 GB / 13.87 GB", color: "var(--color-primary)", pct: 76 },
      { label: "Disk", value: "59.6%", sub: "90.30 GB free • C:", color: "var(--color-primary-hover)", pct: 60 },
      { label: "Network", value: "Active", sub: "Ethernet 2 • 1.1 MB/s ↓", color: "var(--color-secondary)", pct: 100 },
    ],
    highlights: [
      "Live CPU & Memory usage history graphs",
      "Per-drive storage overview with free space bars",
      "Real-time Download (1.1 MB/s) & Upload (32.7 KB/s) speed",
      "Top running processes with PID, CPU%, Memory & Status",
      "One-click Refresh & Export JSON report",
    ],
  },
  {
    id: "cpu",
    label: "CPU",
    icon: "▤",
    accent: "var(--color-primary)",
    title: "Processor Information",
    subtitle: "Deep-dive into cores, threads, clock speed & processor architecture",
    stats: [
      { label: "Cores", value: "4", sub: "Physical Cores", color: "var(--color-primary)", pct: 100 },
      { label: "Threads", value: "4", sub: "Logical Processors", color: "var(--color-secondary)", pct: 100 },
      { label: "Max Speed", value: "3201 MHz", sub: "Turbo / Base Clock", color: "var(--color-primary-hover)", pct: 85 },
      { label: "Current", value: "3201 MHz", sub: "Active Frequency", color: "var(--color-primary)", pct: 85 },
    ],
    details: [
      ["Processor Name", "Intel(R) Core(TM) i5-6500 CPU @ 3.20GHz"],
      ["Processor ID", "BFEBFBFF000506E3"],
      ["Socket Designation", "U3E1"],
      ["Manufacturer", "GenuineIntel"],
      ["Architecture", "Intel64 Family 6 Model 94 Stepping 3"],
      ["Address / Data Width", "64 bit / 64 bit"],
      ["Device ID & Status", "CPU0 • OK"],
    ],
  },
  {
    id: "ram",
    label: "RAM",
    icon: "▥",
    accent: "var(--color-primary)",
    title: "Memory Information",
    subtitle: "Slot-by-slot RAM breakdown with speed, voltage & manufacturer",
    stats: [
      { label: "Total Physical", value: "13.87 GB", sub: "3 Modules Installed", color: "var(--color-primary)", pct: 100 },
      { label: "Available", value: "2.36 GB", sub: "Free Memory", color: "var(--color-secondary)", pct: 17 },
      { label: "Used Memory", value: "11.51 GB", sub: "83.0% Utilized", color: "var(--color-primary-hover)", pct: 83 },
    ],
    modules: [
      {
        slot: "ChannelA-DIMM0",
        badges: ["4 GB", "DDR3", "1600 MHz"],
        manufacturer: "Samsung",
        part: "M378B5173DB0-CK0",
        voltage: "1.35V",
        form: "DIMM • 64 bits",
      },
      {
        slot: "ChannelA-DIMM1",
        badges: ["2 GB", "DDR3", "1600 MHz"],
        manufacturer: "1310",
        part: "9DNCCM4B-TATP",
        voltage: "1.35V",
        form: "DIMM • 64 bits",
      },
    ],
  },
  {
    id: "screens",
    label: "Screens",
    icon: "▣",
    accent: "var(--color-primary)",
    title: "Screen Information",
    subtitle: "Multi-monitor detection with resolution, size, port & refresh rate",
    stats: [
      { label: "Displays", value: "2", sub: "Connected Monitors", color: "var(--color-primary)", pct: 100 },
      { label: "Largest Size", value: '21.5"', sub: "Physical Diagonal", color: "var(--color-primary)", pct: 75 },
      { label: "Highest Res", value: "1920 × 1080", sub: "Full HD", color: "var(--color-primary)", pct: 100 },
      { label: "Connections", value: "DP, HDMI", sub: "Active Interfaces", color: "var(--color-primary-hover)", pct: 100 },
    ],
    details: [
      ["Display 1", 'DELL SE2225HM • 21.5" • DisplayPort • S/N: J718WH4'],
      ["Display 2", 'DELL SE2225HM • 21.5" • HDMI • 1920×1080 @ 59 Hz'],
      ["Manufacturer", "DEL (Dell Technologies)"],
    ],
  },
  {
    id: "network",
    label: "Network",
    icon: "⇄",
    accent: "var(--color-secondary)",
    title: "Network Information",
    subtitle: "Full adapter specs including IPv4, Subnet, Gateway & MAC address",
    stats: [
      { label: "Connected", value: "2", sub: "Active Adapters", color: "var(--color-primary)", pct: 100 },
      { label: "LAN / Ethernet", value: "2", sub: "Wired Connections", color: "var(--color-secondary)", pct: 100 },
      { label: "Wi-Fi", value: "0", sub: "No Wireless Active", color: "var(--color-primary)", pct: 0 },
    ],
    details: [
      ["Ethernet (Intel I219-V)", "27.54.148.82 (Public, IPv4) • MAC: 40-8D-5C-49-9E-CD"],
      ["Subnet / Gateway", "27.54.148.80/30 • GW: 27.54.148.81"],
      ["Ethernet 2 (Realtek GbE)", "10.160.23.82 (Private, IPv4) • MAC: 10-FE-ED-06-B3-0B"],
      ["Subnet / Gateway", "10.160.23.0/24 • GW: 10.160.23.1"],
    ],
  },
  {
    id: "storage",
    label: "Storage",
    icon: "▤",
    accent: "var(--color-primary-hover)",
    title: "Storage Information",
    subtitle: "Physical SSD & HDD inventory with serials, firmware & partitions",
    stats: [
      { label: "Total Drives", value: "3", sub: "2 SSD(s) • 1 HDD(s)", color: "var(--color-primary)", pct: 100 },
      { label: "Total Capacity", value: "1.24 TB", sub: "Combined Space", color: "var(--color-primary)", pct: 100 },
      { label: "Free Space", value: "969.5 GB", sub: "Available Now", color: "var(--color-secondary)", pct: 76 },
      { label: "Used", value: "23.5%", sub: "Across All Drives", color: "var(--color-secondary)", pct: 24 },
    ],
    details: [
      ["Drive #1 (SSD)", "GIGABYTE GP-GSTFS31120GNTD • 111.79 GB • FW: SBFM61.3"],
      ["Drive #2 (SSD)", "KINGSTON SA400S37240G • 223.57 GB • FW: R0105A"],
      ["Drive #3 (HDD)", "WDC WD1003FZEX-00MK2A0 • 931.51 GB • 2 Partitions"],
    ],
  },
  {
    id: "health",
    label: "Storage Health",
    icon: "♥",
    accent: "var(--color-secondary)",
    title: "Storage Health & S.M.A.R.T.",
    subtitle: "Monitor drive temperature, power-on hours & remaining lifespan",
    stats: [
      { label: "Total Drives", value: "3", sub: "Monitored", color: "var(--color-primary)", pct: 100 },
      { label: "Healthy", value: "3", sub: "All Good", color: "var(--color-secondary)", pct: 100 },
      { label: "Warning", value: "0", sub: "No Issues", color: "var(--color-primary-hover)", pct: 0 },
      { label: "Critical", value: "0", sub: "No Failures", color: "var(--color-danger)", pct: 0 },
    ],
    details: [
      ["GIGABYTE SSD (E:)", "HEALTHY • 23,055 hrs • 33°C • Est. Life: 100%"],
      ["KINGSTON SSD (C:)", "HEALTHY • 35,364 hrs • 41°C • Est. Life: 100%"],
      ["Error Counters", "Zero Read/Write uncorrected errors detected"],
    ],
  },
  {
    id: "motherboard",
    label: "Motherboard & BIOS",
    icon: "⚙",
    accent: "var(--color-primary-hover)",
    title: "Motherboard & BIOS Info",
    subtitle: "Complete baseboard, BIOS version, SMBIOS & chassis details",
    stats: [
      { label: "Model", value: "B150M-D3H", sub: "DDR3-CF", color: "var(--color-primary)", pct: 100 },
      { label: "Vendor", value: "Gigabyte", sub: "Technology Co., Ltd.", color: "var(--color-primary)", pct: 100 },
      { label: "Status", value: "OK", sub: "Primary Board", color: "var(--color-secondary)", pct: 100 },
      { label: "Chassis", value: "Desktop", sub: "Lock: No", color: "var(--text-muted)", pct: 100 },
    ],
    details: [
      ["BIOS Manufacturer", "American Megatrends Inc."],
      ["BIOS Version / Name", "F2 (SMBIOS 2.8)"],
      ["Release Date", "07/29/2015"],
      ["Primary BIOS", "Yes • Status: OK"],
      ["Chassis Security", "None • Base Board"],
    ],
  },
];

export default function PcInfo() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const current = FEATURES.find((f) => f.id === activeTab) || FEATURES[0];

  return (
    <div className="pcinfo-page">
      {/* Background glow */}
      <div className="pcinfo-glow pcinfo-glow-1" />
      <div className="pcinfo-glow pcinfo-glow-2" />

      {/* Hero Section */}
      <header className="pcinfo-hero">
        <div className="pcinfo-badge">
          <span className="pcinfo-dot" /> v1.0.3 • Windows Hardware Monitor
        </div>
        <h1 className="pcinfo-title">
          PC <span>INFO</span>
        </h1>
        <p className="pcinfo-subtitle">
          Ekta lightweight, fast ebong modern desktop tool diye tomar PC-r CPU,
          RAM, Storage Health, Monitor, Network, Motherboard & BIOS-er sob
          details dekho ek jaygay — JSON report export soho.
        </p>

        <div className="pcinfo-cta-row">
          <a
            href={DOWNLOAD_URL}
            className="pcinfo-btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 3v12m0 0l-4-4m4 4l4-4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Get Soft
          </a>
          <span className="pcinfo-file-meta">CPUZX-PY.exe • Free Download</span>
        </div>

        <div className="pcinfo-quick-pills">
          <span>⚡ Live Monitoring</span>
          <span>💾 Export JSON</span>
          <span>❤️ SSD/HDD Health</span>
          <span>🌙 Dark & Clean UI</span>
        </div>
      </header>

      {/* Interactive Feature Showcase */}
      <section className="pcinfo-showcase">
        <aside className="pcinfo-sidebar">
          <div className="pcinfo-sidebar-brand">
            <div className="pcinfo-chip-icon">⊞</div>
            <div>
              <strong>PC INFO</strong>
              <small>Hardware Monitor</small>
            </div>
          </div>

          <nav className="pcinfo-nav">
            {FEATURES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`pcinfo-nav-btn ${activeTab === item.id ? "active" : ""}`}
                onClick={() => setActiveTab(item.id)}
              >
                <span className="pcinfo-nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <a
            href={DOWNLOAD_URL}
            className="pcinfo-sidebar-cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Soft ↓
          </a>
        </aside>

        <main className="pcinfo-panel" key={current.id}>
          <div className="pcinfo-panel-head">
            <div>
              <h2 style={{ color: current.accent }}>{current.title}</h2>
              <p>{current.subtitle}</p>
            </div>
            <span className="pcinfo-online-pill">● Live Preview</span>
          </div>

          {/* Stats Cards */}
          <div className="pcinfo-stats-grid">
            {current.stats.map((s) => (
              <div
                className="pcinfo-stat-card"
                key={s.label}
                style={{ borderColor: `${s.color}44` }}
              >
                <span className="pcinfo-stat-label">{s.label}</span>
                <strong className="pcinfo-stat-value" style={{ color: s.color }}>
                  {s.value}
                </strong>
                <small className="pcinfo-stat-sub">{s.sub}</small>
                <div className="pcinfo-progress-track">
                  <div
                    className="pcinfo-progress-fill"
                    style={{ width: `${s.pct}%`, background: s.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Highlights (Dashboard) */}
          {current.highlights && (
            <div className="pcinfo-box">
              <h3>Key Capabilities</h3>
              <ul className="pcinfo-checklist">
                {current.highlights.map((h) => (
                  <li key={h}>
                    <span className="pcinfo-check">✓</span> {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* RAM Modules */}
          {current.modules && (
            <div className="pcinfo-modules-grid">
              {current.modules.map((m) => (
                <div className="pcinfo-box" key={m.slot}>
                  <div className="pcinfo-mod-head">
                    <h3>{m.slot}</h3>
                    <div className="pcinfo-mod-badges">
                      {m.badges.map((b) => (
                        <span key={b}>{b}</span>
                      ))}
                    </div>
                  </div>
                  <div className="pcinfo-kv-list">
                    <div><span>Manufacturer</span><strong>{m.manufacturer}</strong></div>
                    <div><span>Part Number</span><strong>{m.part}</strong></div>
                    <div><span>Voltage</span><strong>{m.voltage}</strong></div>
                    <div><span>Form Factor</span><strong>{m.form}</strong></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Key-Value Details */}
          {current.details && (
            <div className="pcinfo-box">
              <h3>Detailed Specifications</h3>
              <div className="pcinfo-kv-list">
                {current.details.map(([k, v]) => (
                  <div key={k}>
                    <span>{k}</span>
                    <strong>{v}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </section>

      {/* Bottom CTA */}
      <footer className="pcinfo-footer-cta">
        <div>
          <h3>Ready to inspect your PC in seconds?</h3>
          <p>Download PC INFO v1.0.3 (CPUZX-PY.exe) — fast, clean, no bloat.</p>
        </div>
        <a
          href={DOWNLOAD_URL}
          className="pcinfo-btn-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Get Soft
        </a>
      </footer>
    </div>
  );
}