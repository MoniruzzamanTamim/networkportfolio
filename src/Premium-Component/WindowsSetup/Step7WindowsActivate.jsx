// File: Step8WindowsActivate.jsx
import React, { useState } from 'react';

import OpenPowersheel from '../../assets/Image/windowssetup/openPowersheel.png';
import PasteActivatorCode from '../../assets/Image/windowssetup/pasteactivatorcode.png';
import SelectActivaorNumber from '../../assets/Image/windowssetup/selectActivatorNumber.png';
import CompleteActition from '../../assets/Image/windowssetup/ActivatedWindows.png';




const ACTIVATE_CMD = 'irm https://get.activated.win | iex';

const OFFICIAL_LINKS = {
  activationSettings: 'ms-settings:activation',
};

export default function Step8WindowsActivate() {
  const [copied, setCopied] = useState(false);

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(ACTIVATE_CMD);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="ws-card" style={{ marginBottom: '20px' }}>
      <span className="ws-badge">ধাপ ৭</span>

      <div style={{ marginBottom: '18px' }}>
        <h2 className="ws-title" style={{ marginBottom: '6px' }}>
          Windows Active
        </h2>
        <p className="ws-download-step-desc">
          Windows ইনস্টল ও আপডেট শেষ হলে অ্যাক্টিভেশন স্ট্যাটাস যাচাই বা সম্পন্ন করতে নিচের ধাপগুলো অনুসরণ করুন।
        </p>

        <div style={{ marginBottom: '20px' }}>
          <a className="ws-btn ws-btn-primary" href={OFFICIAL_LINKS.activationSettings}>
            Open Activation Settings
          </a>
          <p className="ws-download-step-desc" style={{ margin: '10px 0 0' }}>
            অফিসিয়ালভাবে Windows Activate করতে এই বাটনে ক্লিক করুন।
          </p>
        </div>

        {/* Step 1 */}
        <section className="ws-download-step" aria-labelledby="ws-act-step-1">
          <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 1</span>
          <h3 className="ws-download-step-title" id="ws-act-step-1">
            First Open PowerShell as Administrator
          </h3>
          <p className="ws-download-step-desc">
            ওয়েব ব্রাউজার থেকে সরাসরি PowerShell (Admin) চালু করা যায় না; তাই <strong>Win + X</strong> চেপে{' '}
            <strong>Terminal (Admin) / PowerShell (Admin)</strong> খুলুন অথবা নিচের বাটন দিয়ে Activation সেটিংস দেখুন।
          </p>
          <figure style={{ margin: '0 0 14px 0' }}>
                      <img
                        src={OpenPowersheel}
                        alt="Windows Setup Language এবং Edition অপশন"
                        className="ws-guide-image"
                      />
                    </figure>
        </section>

        {/* Step 2 */}
        <section className="ws-download-step" aria-labelledby="ws-act-step-2">
          <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 2</span>
          <h3 className="ws-download-step-title" id="ws-act-step-2">
            Command Paste করে Enter দিন এবং অপেক্ষা করুন
          </h3>
          <p className="ws-download-step-desc">
            নিচের কমান্ডটি কপি করে PowerShell (Admin)-এ <strong>Paste</strong> করুন, তারপর <strong>Enter</strong> চাপুন। কয়েক সেকেন্ড অপেক্ষা করলে নতুন একটি Command Prompt / মেনু ওপেন হবে।
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              flexWrap: 'wrap',
              padding: '10px 12px',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.15)',
              marginBottom: '12px',
            }}
          >
            <code style={{ userSelect: 'all', wordBreak: 'break-all' }}>{ACTIVATE_CMD}</code>
            <button
              type="button"
              className="ws-btn ws-btn-primary"
              onClick={handleCopyCommand}
            >
              {copied ? 'Copied!' : 'Copy Command'}
            </button>
          </div>

          <figure style={{ margin: '0 0 14px 0' }}>
                      <img
                        src={PasteActivatorCode}
                        alt="Windows Setup Language এবং Edition অপশন"
                        className="ws-guide-image"
                      />
                    </figure>
        </section>

        {/* Step 3 */}
        <section className="ws-download-step" aria-labelledby="ws-act-step-3">
          <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 3</span>
          <h3 className="ws-download-step-title" id="ws-act-step-3">
            নতুন CMD / স্ক্রিপ্ট মেনু থেকে যাচাই করুন
          </h3>
          <p className="ws-download-step-desc">
            নতুন উইন্ডো আসলে নির্দেশনা অনুযায়ী অপশন সিলেক্ট করুন এবং শেষে <strong>Settings &gt; System &gt; Activation</strong>-এ গিয়ে Windows Activated কি না নিশ্চিত করুন।
          </p>

          <figure style={{ margin: '0 0 14px 0' }}>
                      <img
                        src={SelectActivaorNumber}
                        alt="Windows Setup Language এবং Edition অপশন"
                        className="ws-guide-image"
                      />
                    </figure>
        </section>

        {/* Step 4 */}
        <section className="ws-download-step" aria-labelledby="ws-act-step-4">
          <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 4</span>
          <h3 className="ws-download-step-title" id="ws-act-step-4">
            Activation সফল হলে PowerShell বন্ধ করে PC Restart করুন
          </h3>
          <p className="ws-download-step-desc">
            স্ক্রিনে <strong>Activation successful</strong> বা <strong>Windows Activated</strong> দেখালে যেকোনো key চাপুন।
            এরপর PowerShell ও খোলা activation window বন্ধ করে <strong>Start &gt; Power &gt; Restart</strong> দিয়ে PC restart করুন।
          </p>
          <figure style={{ margin: '0 0 14px 0' }}>
            <img
              src={CompleteActition}
              alt="Windows activation সফল হওয়ার পরের স্ক্রিন"
              className="ws-guide-image"
              loading="lazy"
            />
          </figure>
        </section>
      </div>

      <div className="ws-alert ws-warning">
        <strong>সতর্কতা:</strong> রিমোট স্ক্রিপ্ট চালানোর আগে সোর্স ও নিরাপত্তা যাচাই করে নিন; অফিসিয়াল/কর্পোরেট বা Retail Product Key ব্যবহার করা সবচেয়ে নিরাপদ।
      </div>

      
    </section>
  );
}
