import React, { useState } from 'react';
import './WindowsSetup.css';
import BootableGuide from './BootableGuide';
import AfterWindowsSetup from './afterwindowssetup';
import WindowsActivate from './Step7WindowsActivate';
import fileCopyImage from '../../assets/Image/windowssetup/FileCopy.webp';

const brandKeys = [
  { brand: 'HP', bios: 'F10', boot: 'F9' },
  { brand: 'Dell', bios: 'F2', boot: 'F12' },
  { brand: 'Lenovo', bios: 'F1 বা F2 (Novo Button)', boot: 'F12' },
  { brand: 'Asus', bios: 'F2 বা Del', boot: 'Esc বা F8' },
  { brand: 'Acer', bios: 'F2 বা Del', boot: 'F12' },
  { brand: 'Gigabyte (PC)', bios: 'Del', boot: 'F12' },
  { brand: 'MSI (PC)', bios: 'Del', boot: 'F11' },
];

const steps = [
  {
    id: 1,
    title: 'প্রি-সেটআপ চেকলিস্ট (শুরু করার আগে)',
    badge: 'ধাপ ১',
    desc: 'উইন্ডোজ দেওয়ার আগে নিচের কাজগুলো অবশ্যই সেরে নিন। যেকোনো একটি বাদ পড়লে আপনার দরকারি ফাইল হারিয়ে যেতে পারে বা মাঝপথে পিসি বন্ধ হয়ে যেতে পারে।',
    checklist: [
      'Desktop এবং Downloads ফোল্ডারের সব দরকারি ফাইল অন্য ড্রাইভে (D: বা E:) কপি করে নিন।',
      'ল্যাপটপ হলে চার্জার প্লাগ-ইন করে নিন।',
      'একটি ৮ জিবি বা তার বড় বুটেবল পেনড্রাইভ (Rufus দিয়ে তৈরি করা) প্রস্তুত রাখুন।',
      'পেনড্রাইভটি পিসির সাথে লাগিয়ে নিন।',
    ],
    fileCopyImage: true,
    warning: 'Windows ইনস্টল করার সময় কোনো Partition (পার্টিশন) ডিলিট বা ফরম্যাট করলে, সেই ড্রাইভের ভেতরের সমস্ত ছবি, ভিডিও, ডকুমেন্ট ও ফাইল চিরতরে মুছে যাবে। বিশেষ করে Desktop, Documents, Downloads, এবং Pictures ফোল্ডারের সবকিছুই C: ড্রাইভে থাকে।',
  },
  {
    id: 2,
    title: 'বুটেবল পেনড্রাইভ তৈরি করুন',
    badge: 'ধাপ ২',
    desc: 'Windows সেটআপের আগে ISO ও Rufus অথবা Media Creation Tool দিয়ে পেনড্রাইভ প্রস্তুত করুন।',
    isBootableGuide: true,
  },
  {
    id: 3,
    title: 'BIOS ও Boot Menu-তে প্রবেশ করুন',
    badge: 'ধাপ ৩',
    desc: 'পিসি চালু করার সাথে সাথেই (লোগো আসার আগেই) আপনার ব্র্যান্ড অনুযায়ী নিচের নির্দিষ্ট বাটনটি বারবার চাপতে থাকুন। নিচে আপনার ব্র্যান্ডটি সিলেক্ট করে দেখে নিন কোন বাটন চাপবেন:',
    isBrandSelector: true,
    tip: 'সহজ উপায়: BIOS-এর ভেতরে না ঢুকে সরাসরি "Boot Menu Key" চেপে আপনার পেনড্রাইভের নামটি (যেমন: SanDisk, Kingston) সিলেক্ট করে Enter চাপুন।',
  },
  {
    id: 4,
    title: 'Windows সেটআপ শুরু ও ভাষা নির্বাচন',
    badge: 'ধাপ ৪',
    desc: 'পেনড্রাইভ থেকে পিসি চালু হলে নীল রঙের একটি স্ক্রিন আসবে। এখানে Language এবং Time-এ ডিফল্ট অবস্থাই রেখে "Next" বাটনে ক্লিক করুন। এরপর "Install Now"-তে ক্লিক করুন।',
    tip: 'যদি Product Key চায়, তবে নিচে "I don\'t have a product key" লেখায় ক্লিক করুন।',
    checklist: [
      'Language: English (United States)',
      'Install Now বাটনে ক্লিক করুন।',
      'Windows 10/11 Pro সিলেক্ট করে Next দিন।',
      'Terms & Conditions-এ টিক চিহ্ন দিয়ে Next দিন।',
    ],
  },
  {
    id: 5,
    title: 'সঠিক ড্রাইভ (C:) ফরম্যাট ও পার্টিশন',
    badge: 'ধাপ ৫ (সবচেয়ে গুরুত্বপূর্ণ)',
    desc: 'এখানে দুটি অপশন দেখবেন। নিচের অপশনটি অর্থাৎ "Custom: Install Windows only (advanced)" সিলেক্ট করুন।',
    checklist: [
      'তালিকা থেকে আপনার আগের C ড্রাইভটি খুঁজে বের করুন (সাধারণত এটি 100GB থেকে 250GB এর মধ্যে হয় এবং Name-এ "OS" বা "System" লেখা থাকে)।',
      'শুধুমাত্র সেই ড্রাইভটি সিলেক্ট করে নিচের "Format" বাটনে ক্লিক করুন এবং OK দিন।',
      'ফরম্যাট হয়ে গেলে ওই ড্রাইভটিই সিলেক্ট থাকা অবস্থায় "Next" বাটনে ক্লিক করুন।',
    ],
  },
  {
    id: 6,
    title: 'ইনস্টলেশন ও ফাইনাল সেটআপ',
    badge: 'ধাপ ৬',
    desc: 'এখন উইন্ডোজ ফাইল কপি হতে থাকবে। এতে ১০-১৫ মিনিট সময় লাগতে পারে। এর মধ্যে পিসি কয়েকবার নিজে নিজে রিস্টার্ট হবে—ভয় পাবেন না।',
    checklist: [
      'পিসি রিস্টার্ট হওয়ার সময় পেনড্রাইভটি খুলে ফেলতে পারেন (না খুললে আবার প্রথম থেকে শুরু হতে পারে)।',
      'দেশ হিসেবে Bangladesh এবং Keyboard হিসেবে US সিলেক্ট করুন।',
      'ইন্টারনেট কানেক্ট না করে "I don\'t have internet" দিয়ে এগিয়ে যাওয়া নতুনদের জন্য সহজ।',
      'আপনার নাম এবং পাসওয়ার্ড (না চাইলে ফাঁকা রেখে Next) দিয়ে শেষ করুন।',
    ],
    tip: 'অভিনন্দন! আপনার ডেস্কটপ স্ক্রিন চলে এসেছে। এখন ব্রাউজার ও দরকারি সফটওয়্যারগুলো ইনস্টল করে নিন।',
  },
  {
    id: 7,
    title: 'Windows Activation যাচাই করুন',
    badge: 'ধাপ ৭',
    desc: 'Windows-এর activation status দেখুন এবং প্রয়োজনীয় ধাপ অনুসরণ করুন।',
    isWindowsActivate: true,
  },
  {
    id: 8,
    title: 'Windows Setup-এর পরের কাজগুলো',
    badge: 'ধাপ ৮',
    desc: 'Windows ইনস্টলেশন সম্পন্ন হওয়ার পরের নির্দেশনাগুলো অনুসরণ করুন।',
    isAfterWindowsSetup: true,
  },
];

export default function WindowsSetup() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedBrand, setSelectedBrand] = useState(brandKeys[0]);
  const [checkedItems, setCheckedItems] = useState(() => ({}));

  const step = steps[currentStep];

  const handleCheck = (stepId, idx) => {
    const key = `${stepId}-${idx}`;
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="ws-container">
      <header className="ws-header">
        <h1>সহজ বাংলায় Windows ও BIOS সেটআপ গাইড</h1>
        <p>কোনো কারিগরি অভিজ্ঞতা ছাড়াই নিজে নিজে আপনার পিসি বা ল্যাপটপে উইন্ডোজ দিন</p>
      </header>

      {/* Progress Bar */}
      <div
        className="ws-progress-bar"
        role="progressbar"
        aria-label="Windows setup guide progress"
        aria-valuemin={1}
        aria-valuemax={steps.length}
        aria-valuenow={currentStep + 1}
      >
        <div
          className="ws-progress-fill"
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        ></div>
      </div>

      {/* Step Card */}
      <main className="ws-card">
        <span className="ws-badge">{step.badge}</span>
        <h2 className="ws-title">{step.title}</h2>
        <p className="ws-desc">{step.desc}</p>

        {step.warning && (
          <div className="ws-alert ws-warning">
            <strong>গুরুত্বপূর্ণ সতর্কতা:</strong> {step.warning}
          </div>
        )}

        {step.isBootableGuide && <BootableGuide />}
        {step.isWindowsActivate && <WindowsActivate />}
        {step.isAfterWindowsSetup && <AfterWindowsSetup />}

        {step.fileCopyImage && (
          <figure className="ws-file-copy-figure">
            <img
              className="ws-file-copy-image"
              src={fileCopyImage}
              alt="Windows setup-এর সময় ফাইল কপি হওয়ার স্ক্রিন"
              loading="lazy"
            />
          </figure>
        )}

        {/* Interactive Brand Selector for Step 2 */}
        {step.isBrandSelector && (
          <div className="ws-brand-box">
            <label htmlFor="brand-select">আপনার ল্যাপটপ বা মাদারবোর্ডের ব্র্যান্ড সিলেক্ট করুন:</label>
            <select
              id="brand-select"
              value={selectedBrand.brand}
              onChange={(e) => {
                const found = brandKeys.find((b) => b.brand === e.target.value);
                setSelectedBrand(found);
              }}
            >
              {brandKeys.map((b) => (
                <option key={b.brand} value={b.brand}>
                  {b.brand}
                </option>
              ))}
            </select>

            <div className="ws-key-results">
              <div className="ws-key-card">
                <span>BIOS Key</span>
                <strong>{selectedBrand.bios}</strong>
              </div>
              <div className="ws-key-card highlight">
                <span>Boot Menu Key</span>
                <strong>{selectedBrand.boot}</strong>
              </div>
            </div>
          </div>
        )}

        {/* Interactive Checklist */}
        {step.checklist && (
          <ul className="ws-checklist">
            {step.checklist.map((item, idx) => {
              const key = `${step.id}-${idx}`;
              const isChecked = !!checkedItems[key];
              return (
                <li key={key} className={isChecked ? 'checked' : ''}>
                  <label>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleCheck(step.id, idx)}
                    />
                    <span>{item}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}

        {/* Tip Box */}
        {step.tip && (
          <div className="ws-alert ws-tip">
            <strong>টিপস:</strong> {step.tip}
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="ws-nav">
          <button
            className="ws-btn ws-btn-secondary"
            onClick={prevStep}
            disabled={currentStep === 0}
          >
            ← আগের ধাপ
          </button>
          <span className="ws-step-count">
            {currentStep + 1} / {steps.length}
          </span>
          <button
            className="ws-btn ws-btn-primary"
            onClick={nextStep}
            disabled={currentStep === steps.length - 1}
          >
            পরবর্তী ধাপ →
          </button>
        </div>
      </main>
    </div>
  );
}




