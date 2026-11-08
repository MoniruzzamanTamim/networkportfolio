
import React, { useEffect, useRef } from "react";
import "./Experience.css";

const Experience = () => {
  const timelineRef = useRef(null);

  useEffect(() => {
    const timeline = timelineRef.current;

    if (!timeline) return;

    const timelineItems =
      timeline.querySelectorAll(".timeline-item");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay =
              entry.target.getAttribute("data-delay") || "0s";

            entry.target.style.animation = `
              slideInRight
              0.6s
              cubic-bezier(0.4, 0, 0.2, 1)
              forwards
              ${delay}
            `;

            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.2,
      }
    );

    timelineItems.forEach((item, index) => {
      item.setAttribute("data-delay", `${index * 0.15}s`);
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">

        {/* Header */}
        <div className="experience-header">
          <span className="experience-label">
            CAREER JOURNEY
          </span>

          <h2 className="experience-title">
            Professional Experience
          </h2>

          <p className="experience-subtitle">
            Experienced in ISP network operations, core and access
            infrastructure, routing, bandwidth management, network
            monitoring, and enterprise technical support.
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="timeline-wrapper">

          <div className="timeline-line"></div>

          {/* Experience 1 */}
          <div className="timeline-item">
            <div className="timeline-marker">
              <span></span>
            </div>

            <div className="timeline-content">

              <span className="timeline-date">
                February 2022 – Present
              </span>

              <div className="timeline-role">
                <h3 className="timeline-title">
                  Executive (NOC & Support)
                </h3>

                <h4 className="timeline-company">
                  Xpress Technology Ltd
                </h4>
              </div>

              <div className="timeline-details">

                <p className="timeline-desc">
                  <strong>Core & Access Device Configuration:</strong>{" "}
                  Configured, managed, and troubleshot enterprise
                  routers, core switches, and access devices to
                  establish a stable and reliable network infrastructure.
                </p>

                <p className="timeline-desc">
                  <strong>Corporate Client & Reseller Maintenance:</strong>{" "}
                  Managed corporate client infrastructures and
                  maintained reseller device operations, ensuring
                  continuous uptime, high availability, and seamless
                  service delivery.
                </p>

                <p className="timeline-desc">
                  <strong>P2P Client & Upstream Communication:</strong>{" "}
                  Implemented Point-to-Point (P2P) wireless/fiber
                  connectivity for clients and managed upstream
                  communication to optimize routing paths and
                  minimize latency.
                </p>

                <p className="timeline-desc">
                  <strong>Core Routing & Bandwidth Provisioning:</strong>{" "}
                  Managed dynamic routing protocols (OSPF, BGP)
                  and configured MikroTik BRAS, PPPoE servers,
                  and dynamic bandwidth queuing for optimal performance.
                </p>

                <p className="timeline-desc">
                  <strong>FTTx & OLT Infrastructure Support:</strong>{" "}
                  Assisted in managing PON/OLT architectures,
                  tracking optical power levels (Tx/Rx dBm),
                  and coordinating with field engineering teams
                  for end-to-end link troubleshooting.
                </p>

                <p className="timeline-desc">
                  <strong>Network Monitoring & Troubleshooting:</strong>{" "}
                  Monitored real-time network health, traffic telemetry,
                  and link capacity using Cacti and The Dude,
                  performing rapid Ping/Traceroute diagnostics to
                  resolve fiber cuts, packet loss, and downtime issues.
                </p>

                <p className="timeline-desc">
                  <strong>Network Security & Failover:</strong>{" "}
                  Implemented firewall filtering, DoS mitigation,
                  NAT/PAT, and Multi-WAN load balancing with
                  automated failover rules to secure enterprise
                  infrastructure.
                </p>

              </div>

              <div className="experience-tags">
                <span>NOC Operations</span>
                <span>OSPF</span>
                <span>BGP</span>
                <span>MikroTik</span>
                <span>BRAS / PPPoE</span>
                <span>OLT / FTTx</span>
                <span>Cacti</span>
                <span>The Dude</span>
                <span>Network Security</span>
                <span>Load Balancing</span>
                <span>P2P Connectivity</span>
              </div>

            </div>
          </div>

          {/* Experience 2 */}
          <div className="timeline-item">
            <div className="timeline-marker">
              <span></span>
            </div>

            <div className="timeline-content">

              <span className="timeline-date">
                August 2021 – December 2021
              </span>

              <div className="timeline-role">
                <h3 className="timeline-title">
                  Jr. Support Engineer
                </h3>

                <h4 className="timeline-company">
                  TechCare
                </h4>
              </div>

              <div className="timeline-details">

                <p className="timeline-desc">
                  <strong>Client Technical Support & Diagnostics:</strong>{" "}
                  Provided remote technical support and client
                  troubleshooting using remote desktop management
                  tools such as AnyDesk and TeamViewer.
                </p>

                <p className="timeline-desc">
                  <strong>Escalation & Cross-Functional Collaboration:</strong>{" "}
                  Collaborated closely with senior network and
                  systems engineering teams to diagnose, escalate,
                  and resolve complex client-side connectivity and
                  hardware issues promptly.
                </p>

              </div>

              <div className="experience-tags">
                <span>Technical Support</span>
                <span>AnyDesk</span>
                <span>TeamViewer</span>
                <span>Troubleshooting</span>
                <span>Client Support</span>
                <span>Remote Assistance</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
