// File: Afterwindowssetup.jsx
import React, { useState } from 'react';

const OFFICIAL_LINKS = {
  windowsUpdate: 'ms-settings:windowsupdate',
  nvidia: 'https://www.nvidia.com/Download/index.aspx',
  amd: 'https://www.amd.com/en/support',
  intel: 'https://www.intel.com/content/www/us/en/download-center/home.html',
  vscode: 'https://code.visualstudio.com/',
  git: 'https://git-scm.com/',
  chrome: 'https://www.google.com/chrome/',
  vlc: 'https://www.videolan.org/vlc/',
  sevenZip: 'https://www.7-zip.org/',
  winrar: 'https://www.win-rar.com/',
};

const END_USER_DOWNLOADS = [
  { label: 'Google Chrome', href: OFFICIAL_LINKS.chrome, primary: true },
  { label: 'VLC Media Player', href: OFFICIAL_LINKS.vlc },
  { label: '7-Zip', href: OFFICIAL_LINKS.sevenZip },
  { label: 'WinRAR', href: OFFICIAL_LINKS.winrar },
];

export default function Afterwindowssetup() {
  const [mode, setMode] = useState('essentials');

  return (
    <section className="ws-card" style={{ marginBottom: '20px' }}>
      <span className="ws-badge">সেটআপের পর করণীয়</span>

      <div style={{ marginBottom: '18px' }}>
        <h2 className="ws-title" style={{ marginBottom: '6px' }}>
          Windows সেটআপ শেষ হওয়ার পর কী কী করতে হবে
        </h2>
        <p className="ws-download-step-desc">
          নতুন Windows ইনস্টল শেষ হলে ড্রাইভার, সিকিউরিটি, পারফরম্যান্স ও প্রয়োজনীয় সফটওয়্যার ঠিক রাখতে নিচের ধাপগুলো অনুসরণ করুন।
        </p>

        {/* Step 1 */}
        <section className="ws-download-step" aria-labelledby="aws-1">
          <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 1</span>
          <h3 className="ws-download-step-title" id="aws-1">
            Windows Update সম্পন্ন করুন
          </h3>
          <p className="ws-download-step-desc">
            <strong>Settings &gt; Windows Update</strong> এ গিয়ে <strong>Check for updates</strong> চাপুন। সব জরুরি আপডেট ও Optional Driver ইনস্টল করে পিসি রিস্টার্ট দিন।
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
            <a className="ws-btn ws-btn-primary" href={OFFICIAL_LINKS.windowsUpdate}>
              Windows Update খুলুন
            </a>
          </div>
        </section>

        {/* Step 2 */}
        <section className="ws-download-step" aria-labelledby="aws-2">
          <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 2</span>
          <h3 className="ws-download-step-title" id="aws-2">
            Chipset, GPU ও Network Driver যাচাই করুন
          </h3>
          <p className="ws-download-step-desc">
            <strong>Win + X</strong> চেপে <strong>Device Manager</strong> খুলুন। কোনো ডিভাইসে হলুদ সতর্কতা চিহ্ন থাকলে ব্র্যান্ড বা GPU ভেন্ডর থেকে অফিসিয়াল ড্রাইভার দিন।
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
            <a className="ws-btn ws-btn-secondary" href={OFFICIAL_LINKS.nvidia} target="_blank" rel="noopener noreferrer">
              NVIDIA Driver
            </a>
            <a className="ws-btn ws-btn-secondary" href={OFFICIAL_LINKS.amd} target="_blank" rel="noopener noreferrer">
              AMD Driver
            </a>
            <a className="ws-btn ws-btn-secondary" href={OFFICIAL_LINKS.intel} target="_blank" rel="noopener noreferrer">
              Intel Driver
            </a>
          </div>
        </section>

        {/* Step 3 */}
        <section className="ws-download-step" aria-labelledby="aws-3">
          <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 3</span>
          <h3 className="ws-download-step-title" id="aws-3">
            Partition, Activation ও Time Zone ঠিক করুন
          </h3>
          <p className="ws-download-step-desc">
            <strong>This PC</strong> চেক করে সব ড্রাইভ নিশ্চিত করুন, <strong>Settings &gt; System &gt; Activation</strong> থেকে লাইসেন্স দেখুন এবং Time zone <strong>(UTC+06:00) Dhaka</strong> সেট করুন।
          </p>
        </section>

        {/* Mode Switcher */}
        <section aria-labelledby="aws-mode-title">
          <h3 className="ws-download-step-title" id="aws-mode-title" style={{ marginBottom: '10px' }}>
            <span className="ws-step-arrow" aria-hidden="true">➜</span> আপনার প্রয়োজন অনুযায়ী নিচের অপশন বেছে নিন
          </h3>

          <div
            role="tablist"
            aria-label="Post-setup অপশন নির্বাচন"
            style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '14px' }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'essentials'}
              className={`ws-btn ${mode === 'essentials' ? 'ws-btn-primary' : 'ws-btn-secondary'}`}
              onClick={() => setMode('essentials')}
            >
              Basic &amp; Security
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'pro'}
              className={`ws-btn ${mode === 'pro' ? 'ws-btn-primary' : 'ws-btn-secondary'}`}
              onClick={() => setMode('pro')}
            >
              Developer &amp; Lab Tools
            </button>
          </div>
        </section>

        {/* Step 4 Tab Panel */}
       {/* Step 4 Tab Panel */}
        <section aria-label="Post-setup checklist">
          {mode === 'essentials' ? (
            <div className="ws-download-step" role="tabpanel" style={{ marginBottom: '16px' }}>
              <span className="ws-step-arrow" aria-hidden="true">➜</span>
              <span className="ws-download-step-number">Step 4</span>
              <h3 className="ws-download-step-title">
                End-User Essential Apps, Security ও Restore Point
              </h3>
              <ul className="ws-checklist" style={{ marginBottom: '12px' }}>
                <li style={{ display: 'block', cursor: 'default' }}>
                  <strong>Browser &amp; Media:</strong> Google Chrome, Media Player ও PDF Reader ইনস্টল করুন।
                </li>
                <li style={{ display: 'block', cursor: 'default' }}>
                  <strong>Windows Security:</strong> Real-time protection ও Firewall চালু রাখুন।
                </li>
                <li style={{ display: 'block', cursor: 'default' }}>
                  <strong>Startup Apps:</strong> <strong>Task Manager &gt; Startup apps</strong> থেকে অপ্রয়োজনীয় অ্যাপ Disable করুন।
                </li>
                <li style={{ display: 'block', cursor: 'default' }}>
                  <strong>Restore Point:</strong> <strong>Create a restore point</strong> সার্চ করে C: ড্রাইভের একটি Restore Point তৈরি করুন।
                </li>
              </ul>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {END_USER_DOWNLOADS.map((item) => (
                  <a
                    key={item.label}
                    className={`ws-btn ${item.primary ? 'ws-btn-primary' : 'ws-btn-secondary'}`}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.label} ডাউনলোড
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="ws-download-step" role="tabpanel" style={{ marginBottom: '16px' }}>
              <span className="ws-step-arrow" aria-hidden="true">➜</span>
              <span className="ws-download-step-number">Step 4</span>
              <h3 className="ws-download-step-title">
                Developer, VM ও Networking Tools
              </h3>
              <ul className="ws-checklist" style={{ marginBottom: '12px' }}>
                <li style={{ display: 'block', cursor: 'default' }}>
                  <strong>Code &amp; Git:</strong> VS Code ও Git ইনস্টল করে SSH/credentials সেট করুন।
                </li>
                <li style={{ display: 'block', cursor: 'default' }}>
                  <strong>Virtualization:</strong> VMware Workstation, VirtualBox বা Hyper-V চালু করে Lab VM প্রস্তুত রাখুন।
                </li>
                <li style={{ display: 'block', cursor: 'default' }}>
                  <strong>Network Utilities:</strong> Winbox, PuTTY/OpenSSH, Wireshark ও IP Scanner ইনস্টল করুন।
                </li>
              </ul>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
                <a className="ws-btn ws-btn-primary" href={OFFICIAL_LINKS.vscode} target="_blank" rel="noopener noreferrer">
                  VS Code ডাউনলোড
                </a>
                <a className="ws-btn ws-btn-secondary" href={OFFICIAL_LINKS.git} target="_blank" rel="noopener noreferrer">
                  Git ডাউনলোড
                </a>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {END_USER_DOWNLOADS.slice(0, 3).map((item) => (
                  <a
                    key={item.label}
                    className="ws-btn ws-btn-secondary"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.label} ডাউনলোড
                  </a>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      <div className="ws-alert ws-warning">
        <strong>সতর্কতা:</strong> অজানা বা ক্র্যাকড সোর্স থেকে ড্রাইভার বা সফটওয়্যার নামালে সিস্টেমে ম্যালওয়্যার ও নিরাপত্তার ঝুঁকি তৈরি হতে পারে।
      </div>
    </section>
  );
}
