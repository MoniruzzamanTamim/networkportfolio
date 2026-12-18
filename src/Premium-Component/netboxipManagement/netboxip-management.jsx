import React, { useMemo, useState } from "react";
import "./netboxip-management.css";

const SECTIONS = [
  {
    id: "overview",
    badge: "A-Z",
    title: "Architecture & Overview",
    summary: "NetBox Docker stack components, ports, and operational scope.",
    blocks: [
      {
        heading: "Stack Components",
        type: "list",
        items: [
          "netbox: Python/Django app & Gunicorn/Unit (Host 8000 -> Container 8080)",
          "postgres: PostgreSQL database for IPAM, DCIM, and audit history",
          "redis & redis-cache: Valkey/Redis queues and caching",
          "netbox-worker & netbox-housekeeping: Background jobs and cleanup",
        ],
      },
      {
        heading: "Quick Status Check",
        type: "code",
        label: "bash",
        code: `cd ~/netbox-docker
docker compose ps
curl -I http://127.0.0.1:8000`,
      },
    ],
  },
  {
    id: "config",
    badge: "CONFIG",
    title: "Installation & IPAM Configuration",
    summary: "Base Docker setup, superuser, Site/RIR/VRF/VLAN/Prefix hierarchy, RBAC & API.",
    blocks: [
      {
        heading: "1. Base Server & Docker Compose Setup",
        type: "code",
        label: "bash",
        code: `sudo apt update && sudo apt upgrade -y
sudo apt install -y ca-certificates curl gnupg git nano
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER && newgrp docker

git clone -b release https://github.com/netbox-community/netbox-docker.git
cd netbox-docker

cat << 'EOF' > docker-compose.override.yml
services:
  netbox:
    ports:
      - "8000:8080"
EOF

docker compose pull && docker compose up -d
sudo ufw allow 8000/tcp`,
      },
      {
        heading: "2. Create Superuser",
        type: "code",
        label: "bash",
        code: `docker compose exec netbox /opt/netbox/netbox/manage.py createsuperuser`,
      },
      {
        heading: "3. Core IPAM Hierarchy (Web UI)",
        type: "table",
        headers: ["Object", "Menu Path", "Example", "Notes"],
        rows: [
          ["Site", "Organization > Sites", "HQ-Dhaka", "Status: Active"],
          ["RIR", "IPAM > RIRs", "RFC1918", "Private: Checked"],
          ["VRF", "IPAM > VRFs", "MGMT-VRF", "RD: 65000:10, Enforce unique"],
          ["VLAN", "IPAM > VLANs", "100 - MGMT-VLAN", "Linked to Site"],
          ["Prefix & IP", "IPAM > Prefixes", "10.10.0.0/24", "GW: 10.10.0.1/24"],
        ],
      },
      {
        heading: "4. REST API: Create Prefix & Assign Next Available IP",
        type: "code",
        label: "bash",
        code: `NETBOX_URL="http://127.0.0.1:8000"
TOKEN="<your_write_enabled_token>"

PREFIX_ID=$(curl -s -X POST "\${NETBOX_URL}/api/ipam/prefixes/" \\
  -H "Authorization: Token \${TOKEN}" \\
  -H "Content-Type: application/json" \\
  -d '{"prefix":"10.20.0.0/24","status":"active","description":"Access POP block"}' | jq -r '.id')

curl -s -X POST "\${NETBOX_URL}/api/ipam/prefixes/\${PREFIX_ID}/available-ips/" \\
  -H "Authorization: Token \${TOKEN}" \\
  -H "Content-Type: application/json" \\
  -d '{"status":"active","dns_name":"olt-gw-01.hq.local","description":"Assigned via API"}'`,
      },
    ],
  },
  {
    id: "lifecycle",
    badge: "OPS",
    title: "Server Stop, Start & Restart",
    summary: "Safe container lifecycle commands, upgrades, and backup/restore.",
    blocks: [
      {
        heading: "Stop / Start / Restart",
        type: "code",
        label: "bash",
        code: `cd ~/netbox-docker

# Stop containers (keep volumes & DB data)
docker compose stop

# Start containers
docker compose start

# Restart only NetBox web service
docker compose restart netbox

# Recreate stack cleanly without losing Postgres volume
docker compose up -d --force-recreate

# Full teardown (CAUTION: add -v only if you want to wipe volumes)
docker compose down`,
      },
      {
        heading: "Backup & Restore (PostgreSQL + Config)",
        type: "code",
        label: "bash",
        code: `mkdir -p ~/backups/netbox

# Backup
docker compose exec -T postgres pg_dump -U netbox netbox | gzip > ~/backups/netbox/netbox_db_$(date +%F).sql.gz
tar -czf ~/backups/netbox/netbox_cfg_$(date +%F).tar.gz docker-compose.yml docker-compose.override.yml configuration/ 2>/dev/null || true
find ~/backups/netbox -type f -mtime +14 -delete

# Restore
gunzip -c ~/backups/netbox/netbox_db_YYYY-MM-DD.sql.gz | docker compose exec -T postgres psql -U netbox -d netbox`,
      },
    ],
  },
  {
    id: "troubleshoot",
    badge: "DEBUG",
    title: "Troubleshooting Runbook",
    summary: "Fixes for unhealthy containers, reset connections, login issues, and API errors.",
    blocks: [
      {
        heading: "Logs & Health Diagnostics",
        type: "code",
        label: "bash",
        code: `docker compose ps
docker compose logs --tail=80 netbox
docker compose logs --tail=50 postgres`,
      },
      {
        heading: "Common Issues & Fixes",
        type: "table",
        headers: ["Symptom", "Root Cause", "Action"],
        rows: [
          [
            "curl: (56) Recv failure / unhealthy",
            "Migrations, trace_paths, or search index still running",
            "Wait 1-2 min, follow logs, then check curl -I http://127.0.0.1:8000",
          ],
          [
            "Skipping config initialization (DB unavailable)",
            "Superuser ran before Postgres finished booting",
            "Run manage.py migrate, then recreate superuser if login fails",
          ],
          [
            "API 403 Forbidden",
            "Token missing Write flag or Group lacks add/change permission",
            "Verify API token scope and Admin > Permissions",
          ],
          [
            "API 400 Bad Request on available-ips",
            "Prefix full or VRF scope mismatch",
            "Check available IPs and pass matching vrf ID",
          ],
        ],
      },
    ],
  },
];

export default function NetBoxIPManagement() {
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState("");

  const filteredSections = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SECTIONS.filter((sec) => {
      const tabMatch = activeTab === "all" || sec.id === activeTab;
      if (!tabMatch) return false;
      if (!q) return true;
      const haystack = JSON.stringify(sec).toLowerCase();
      return haystack.includes(q);
    });
  }, [activeTab, search]);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId(""), 1800);
    } catch {
      setCopiedId("");
    }
  };

  return (
    <div className="nb-doc">
      <section className="nb-hero">
        <div className="nb-container">
          <div className="nb-kicker">IPAM &amp; DCIM DOCUMENTATION</div>
          <h1>NetBox Management Guide</h1>
          <p>
            Configuration, Server lifecycle, Backup/Restore, API Automation
            and Troubleshooting for NetBox Docker.
          </p>

          <div className="nb-info-grid">
            <div className="nb-info-card">
              <span>Platform</span>
              <strong>Ubuntu Server</strong>
            </div>
            <div className="nb-info-card">
              <span>Deployment</span>
              <strong>Docker Compose</strong>
            </div>
            <div className="nb-info-card">
              <span>Web Port</span>
              <strong>8000</strong>
            </div>
            <div className="nb-info-card">
              <span>Database</span>
              <strong>PostgreSQL</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="nb-controls">
        <div className="nb-container">
          <input
            type="search"
            className="nb-search"
            placeholder="Search commands, errors, VRF..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search NetBox documentation"
          />

          <nav className="nb-tabs" aria-label="Documentation sections">
            <button
              type="button"
              className={`nb-tab ${activeTab === "all" ? "is-active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              All (A-Z)
            </button>
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                className={`nb-tab ${activeTab === sec.id ? "is-active" : ""}`}
                onClick={() => setActiveTab(sec.id)}
              >
                {sec.title}
              </button>
            ))}
          </nav>
        </div>
      </section>

      <main className="nb-sections">
        <div className="nb-container">
          {filteredSections.map((sec) => (
            <section key={sec.id} className="nb-section">
              <div className="nb-section-heading">
                <span>{sec.badge}</span>
                <h2>{sec.title}</h2>
                <p>{sec.summary}</p>
              </div>

              <div className="nb-steps-list">
                {sec.blocks.map((block, idx) => {
                  const copyKey = `${sec.id}-${idx}`;
                  return (
                    <article key={copyKey} className="nb-step-card">
                      <div className="nb-step-number">
                        {String(idx + 1).padStart(2, "0")}
                      </div>

                      <div className="nb-step-content">
                        <h3>{block.heading}</h3>

                        {block.type === "list" && (
                          <ul className="nb-list">
                            {block.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}

                        {block.type === "code" && (
                          <div className="nb-code-wrapper">
                            <div className="nb-code-header">
                              <span><i></i>Terminal</span>
                              <button
                                type="button"
                                onClick={() => handleCopy(copyKey, block.code)}
                              >
                                {copiedId === copyKey ? "✓ Copied" : "Copy"}
                              </button>
                            </div>
                            <pre className="nb-code">
                              <code>{block.code}</code>
                            </pre>
                          </div>
                        )}

                        {block.type === "table" && (
                          <div className="nb-table-wrap">
                            <table className="nb-table">
                              <thead>
                                <tr>
                                  {block.headers.map((h) => (
                                    <th key={h}>{h}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {block.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {row.map((cell, cIdx) => (
                                      <td key={cIdx}>{cell}</td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}

          {filteredSections.length === 0 && (
            <div className="nb-empty">No matching documentation section found.</div>
          )}
        </div>
      </main>
    </div>
  );
}
