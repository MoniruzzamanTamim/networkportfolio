import React, { useEffect, useRef, useState } from "react";
import "./Skills.css";
import SkillRoadmap from "./SkillRoadmap/SkillRoadmap";

const Skills = () => {
  const sectionRef = useRef(null);
  const [showSkillRoadmap, setShowSkillRoadmap] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const animatedElements = section.querySelectorAll(".animate-on-scroll");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    animatedElements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
    <section ref={sectionRef} id="skills" className="skills-section">
      <div className="skills-container">
        
        {/* Header */}
        <div className="skills-header animate-on-scroll" style={{ "--i": 1 }}>
          <span className="skills-label">TECHNICAL SKILLS</span>
          <h2 className="skills-title">Technical Arsenal</h2>
          <p className="skills-description">
            Enterprise and ISP networking, FTTx access, Linux services, monitoring, and network tools.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">

          {/* 1. Routing & Switching */}
          <div className="skill-card animate-on-scroll" style={{ "--i": 2 }}>
            <div className="card-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="16" y="16" width="6" height="6" rx="1" />
                <rect x="2" y="16" width="6" height="6" rx="1" />
                <rect x="9" y="2" width="6" height="6" rx="1" />
                <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
                <path d="M12 12V8" />
              </svg>
            </div>
            <h3 className="card-title">Routing & Switching</h3>
            <p className="skill-card-description">
              Enterprise and ISP routing, segmentation, and resilient switching.
            </p>
            <ul className="skill-tags">
              <li className="tag">OSPF</li>
              <li className="tag">BGP</li>
              <li className="tag">EIGRP</li>
              <li className="tag">VLAN & Trunking</li>
              <li className="tag">STP / RSTP / MSTP</li>
              <li className="tag">EtherChannel (LACP)</li>
              <li className="tag">Inter-VLAN Routing</li>
              <li className="tag">VRRP / HSRP</li>
              <li className="tag">MPLS</li>
              <li className="tag">Subnetting</li>
            </ul>
          </div>

          {/* 2. MikroTik, Security & VPN */}
          <div className="skill-card animate-on-scroll" style={{ "--i": 3 }}>
            <div className="card-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                <path d="M12 11v3" />
              </svg>
            </div>
            <h3 className="card-title">MikroTik, Security & VPN</h3>
            <p className="skill-card-description">
              Subscriber access, multi-WAN resilience, and bandwidth control.
            </p>
            <ul className="skill-tags">
              <li className="tag">Load Balancing & Failover</li>
              <li className="tag">Firewall (Filter, Layer7, DoS)</li>
              <li className="tag">NAT / PAT & ACL</li>
              <li className="tag">IPsec & PPTP VPN</li>
              <li className="tag">IPIP / GRE / PPP</li>
              <li className="tag">DHCP & PPPoE</li>
              <li className="tag">Queue Management</li>
              <li className="tag">BGP Multihoming</li>
              <li className="tag">Multi-WAN Failover</li>
              <li className="tag">Bandwidth Queuing (PCQ)</li>
            </ul>
          </div>

          {/* 3. ISP & FTTx Infrastructure */}
          <div className="skill-card animate-on-scroll" style={{ "--i": 4 }}>
            <div className="card-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="5" r="3" />
                <circle cx="5" cy="19" r="3" />
                <circle cx="19" cy="19" r="3" />
                <path d="M12 8v4M7 17l3-3m7 3-3-3M8 12h8" />
              </svg>
            </div>
            <h3 className="card-title">ISP &amp; FTTx Infrastructure</h3>
            <p className="skill-card-description">
              End-to-end ISP delivery: Edge BGP/BDIX → Core/Distribution →
              MikroTik BRAS/PPPoE → OLT/ONU access → NOC monitoring.
            </p>
            <ul className="skill-tags">
              <li className="tag">GPON & EPON</li>
              <li className="tag">OLT (Huawei, VSOL, BDCOM)</li>
              <li className="tag">ONU / ONT Provisioning</li>
              <li className="tag">Optical Power (Tx/Rx dBm)</li>
              <li className="tag">PPPoE & BRAS (MikroTik)</li>
              <li className="tag">RADIUS / AAA</li>
              <li className="tag">BDIX & Upstream Peering</li>
              <li className="tag">Full ISP Architecture</li>
            </ul>
          </div>

          {/* 4. Server Administration */}
          <div className="skill-card animate-on-scroll" style={{ "--i": 5 }}>
            <div className="card-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="8" rx="2" />
                <rect x="2" y="14" width="20" height="8" rx="2" />
                <line x1="6" y1="6" x2="6.01" y2="6" />
                <line x1="6" y1="18" x2="6.01" y2="18" />
              </svg>
            </div>
            <h3 className="card-title">Server Administration</h3>
            <p className="skill-card-description">
              Hardened Linux services and containerized workloads.
            </p>
            <ul className="skill-tags">
              <li className="tag">RHEL</li>
              <li className="tag">AlmaLinux</li>
              <li className="tag">Ubuntu Server</li>
              <li className="tag">DNS & Mail Server</li>
              <li className="tag">Proxy & Web Server</li>
              <li className="tag">SELinux & Hardening</li>
              <li className="tag">File & Database Server</li>
              <li className="tag">Docker & Containers</li>
            </ul>
          </div>

          {/* 5. Monitoring & Hardware */}
          <div className="skill-card animate-on-scroll" style={{ "--i": 6 }}>
            <div className="card-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>
            <h3 className="card-title">Monitoring & Hardware</h3>
            <p className="skill-card-description">
              NOC observability, fault isolation, and network hardware health.
            </p>
            <ul className="skill-tags">
              <li className="tag">Ping & Traceroute</li>
              <li className="tag">Network Diagnostics</li>
              <li className="tag">Cacti</li>
              <li className="tag">The Dude</li>
              <li className="tag">Zabbix</li>
              <li className="tag">SNMP (v2c/v3) & Syslog</li>
              <li className="tag">Enterprise Switches & Routers (Cisco, BDCOM, MikroTik)</li>
              <li className="tag">CCTV (DVR / NVR)</li>
              <li className="tag">Access Control Systems</li>
              <li className="tag">BIOS & System Maintenance</li>
            </ul>
          </div>

          {/* 6. Web & Specialization */}
          <div className="skill-card animate-on-scroll" style={{ "--i": 7 }}>
            <div className="card-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </div>
            <h3 className="card-title">Web & Specialization</h3>
            <p className="skill-card-description">
              Web interfaces, service APIs, and network operations automation.
            </p>
            <ul className="skill-tags">
              <li className="tag">React JS</li>
              <li className="tag">JavaScript</li>
              <li className="tag">HTML5 & CSS3</li>
              <li className="tag">Bootstrap 5</li>
              <li className="tag">PHP</li>
              <li className="tag">Python</li>
              <li className="tag">Node.js / Express</li>
              <li className="tag">REST APIs</li>
              <li className="tag">Network Automation & Diagnostics Tools</li>
            </ul>
          </div>

        </div>

        {/* Certifications & Training */}
        <div className="certifications-banner animate-on-scroll" style={{ "--i": 8 }}>
          <div className="cert-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="7" />
              <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
            </svg>
          </div>

          <div className="cert-content">
            <h3 className="cert-title">Official Training & Certifications</h3>
            <div className="cert-tags">
              <span className="cert-tag">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                CCNA (201-300)
              </span>

              <span className="cert-tag">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                MikroTik MTCNA
              </span>

              <span className="cert-tag">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                MikroTik MTCRE
              </span>

              <span className="cert-tag">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                RHEL Server Admin
              </span>
            </div>
          </div>
        </div>

        <div className="skill-map-action animate-on-scroll" style={{ "--i": 9 }}>
          <button
            type="button"
            className="skill-map-button"
            onClick={() => setShowSkillRoadmap(true)}
          >
            <span className="skill-map-button-icon" aria-hidden="true">+</span>
            <span>Show Skill Map</span>
            <span className="skill-map-button-arrow" aria-hidden="true">-&gt;</span>
          </button>
        </div>


                

      </div>
    </section>

      {showSkillRoadmap && (
        <div className="skill-map-modal" role="dialog" aria-modal="true" aria-label="Network skill map">
          <div className="skill-map-modal__content">
            <SkillRoadmap onClose={() => setShowSkillRoadmap(false)} />
          </div>
        </div>
      )}

    </>
  );
};

export default Skills;