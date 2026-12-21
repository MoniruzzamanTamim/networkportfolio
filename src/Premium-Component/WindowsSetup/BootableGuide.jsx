import React, { useState } from 'react';
import bootableIsoPendrive from '../../assets/Image/windowssetup/BootableISOPendrive.png';
import completerufusboot from '../../assets/Image/windowssetup/ReadyBootablePendrive.png';
import directBootPendrive from '../../assets/Image/windowssetup/DirectBootPendrivet.png';
import downloadIso from '../../assets/Image/windowssetup/DownloadISO.png';
import mediaToolDownload from '../../assets/Image/windowssetup/windowsDownlopad.png';
import selectLanguage from '../../assets/Image/windowssetup/SelectLanguage-1.png';

const IMAGES = {
  usbPort: bootableIsoPendrive,
  mediaToolDownload,
  selectLanguage,
  directBootPendrive,
  downloadIso,
  rufus: bootableIsoPendrive,completerufusboot,
};

const OFFICIAL_LINKS = {
  windows10: 'https://www.microsoft.com/en-us/software-download/windows10',
  windows11: 'https://www.microsoft.com/en-us/software-download/windows11',
  rufus: 'https://rufus.ie/',
};

export default function BootableStepsGuide() {
  const [method, setMethod] = useState('direct');

  return (
    <section className="ws-card" style={{ marginBottom: '20px' }}>
      <span className="ws-badge">ধাপে ধাপে প্রস্তুতি</span>

      <div style={{ marginBottom: '18px' }}>
        <h2 className="ws-title" style={{ marginBottom: '6px' }}>
          ধাপ ১: পেনড্রাইভ বুটেবল করা (Windows 10 / Windows 11)
        </h2>

        {/* ১ */}
               <section className="ws-download-step" aria-labelledby="ws-download-step-title">

            <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 1</span>
          <h3 className="ws-download-step-title" id="ws-download-step-title">
          Windows 10 বা Windows 11 ডাউনলোড করতে নিচের লিংকে ক্লিক করুন।
          </h3>
          <p className="ws-download-step-desc">(Microsoft-এর অফিসিয়াল ওয়েবসাইট থেকে ডাউনলোড করা সবচেয়ে নিরাপদ)</p>
          

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '14px' }}>
            <a
              className="ws-btn ws-btn-primary"
              href={OFFICIAL_LINKS.windows10}
              target="_blank"
              rel="noopener noreferrer"
            >
              Windows 10 ডাউনলোড
            </a>
            <a
              className="ws-btn ws-btn-primary"
              href={OFFICIAL_LINKS.windows11}
              target="_blank"
              rel="noopener noreferrer"
            >
              Windows 11 ডাউনলোড
            </a>
          </div>
        </section>

        {/* ২ */}
        <section className="ws-download-step" aria-labelledby="ws-download-step-title">
            <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 2</span>
          <h3 className="ws-download-step-title" id="ws-download-step-title">
            Installation Media ডাউনলোড করুন
          </h3>
          <p className="ws-download-step-desc">
            Microsoft-এর ওয়েবসাইটে <strong>Create Windows 11 Installation Media</strong> অপশনের নিচে{' '}
            <strong>Download Now</strong> ক্লিক করুন। ডাউনলোড শেষ হলে ফাইলটি <strong>Double Click</strong> করে চালু করুন।
          </p>
          <figure className="ws-download-step-figure">
            <img
              className="ws-download-step-image"
              src={IMAGES.mediaToolDownload}
              alt="Create Windows 11 Installation Media-এর Download Now বাটন"
              loading="lazy"
            />
          </figure>
        </section>

        {/* ৩ */}
        <section className="ws-download-step" aria-labelledby="ws-download-step-title">
            <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 3</span>
          <h3 className="ws-download-step-title" id="ws-download-step-title">
          ডাউনলোড হয়ে গেলে ফাইলে <strong>Double Click</strong> করে চালু করুন। 
          </h3>
          <p className="ws-download-step-desc">চালু করার পর নিচের মতো অপশন আসবে, সেখান থেকে নেক্সট করুন।</p>
          <p className="ws-download-step-desc"> Media Creation Tool চালুর পর Language ও Edition দেখে (বা Recommended রেখে) <strong>Next</strong> দিন।</p>
          

          <figure style={{ margin: '0 0 14px 0' }}>
            <img
              src={IMAGES.selectLanguage}
              alt="Language এবং Edition নির্বাচন স্ক্রিন"
              className="ws-guide-image"
            />
          </figure>
        </section>


        {/* ৪ */}
        <section className="ws-download-step" aria-labelledby="ws-download-step-title">

            <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 4</span>
          <h3 className="ws-download-step-title" id="ws-download-step-title">
         লাইসেন্স শর্তাবলি ও মাধ্যম যাচাইয়ের ধাপ
          </h3>
          <p className="ws-download-step-desc"> ১) Media Creation Tool চালুর পর Language ও Edition দেখে (বা Recommended রেখে) <strong>Next</strong> দিন।</p>
          <p className="ws-download-step-desc"> ২) নেক্সট দেওয়ার পর Accept করতে বললে <strong>Accept</strong> করে পরের ধাপে যান। <strong>Next</strong> দিন।</p>


          <figure style={{ margin: '0 0 14px 0' }}>
            <img
              src={IMAGES.selectLanguage}
              alt="Windows Setup Language এবং Edition অপশন"
              className="ws-guide-image"
            />
          </figure>
        </section>

        {/* Remainder Niche ki kaj korte hobe setar*/}
        
                <section>
               <h3 style={{ marginBottom: '10px' }}>
            <span className="ws-step-arrow" aria-hidden="true">➜</span> এখানে একটি গুরুত্বপূর্ণ কাজ করতে হবে। এখান থেকে আপনি সরাসরি (Direct) বুটেবল পেনড্রাইভ তৈরি করতে পারবেন।
            সরাসরি বুটেবল পেনড্রাইভ চাইলে <strong>Direct Bootable Pendrive</strong> বেছে নিন, আর ISO ফাইল নামাতে চাইলে{' '}
            <strong>ISO Download</strong> বেছে নিন।
          </h3>

            <h3 className="ws-download-step-title" id="ws-download-step-title">
       ➜ আপনার পছনের অপশন বেছে নিতে নিচের বাটনে ক্লিক করুন 
          </h3>

           <div
            role="tablist"
            aria-label="Bootable মাধ্যম নির্বাচন"
            style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '14px' }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={method === 'direct'}
              className={`ws-btn ${method === 'direct' ? 'ws-btn-primary' : 'ws-btn-secondary'}`}
              onClick={() => setMethod('direct')}
            >
              Direct Bootable Pendrive
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={method === 'iso'}
              className={`ws-btn ${method === 'iso' ? 'ws-btn-primary' : 'ws-btn-secondary'}`}
              onClick={() => setMethod('iso')}
            >
              ISO Download
            </button>
          </div>

                </section>


        {/* ৫: বাটন অনুযায়ী নিচে শুধু সেই অপশনের তথ্য দেখাবে */}
        <section classsName="rufus-setup-steps" aria-labelledby="ws-download-step-title">
           
           
         

          {method === 'direct' ? (
            <div className='ws-download-step'  role="tabpanel" style={{ marginBottom: '16px' }}>
                <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 5</span>
          <h3 className="ws-download-step-title" id="ws-download-step-title"> Direct Bootable Pendrive</h3>
          <p className="ws-download-step-desc"> USB flash drive অপশনটি সিলেক্ট করে <strong>Next</strong> দিন।</p>
          <p className="ws-download-step-desc"> <strong>নোট:</strong> অবশ্যই পিসিতে ৮ জিবি বা তার বেশি (8GB+) ক্ষমতাসম্পন্ন একটি পেনড্রাইভ কানেক্ট করে রাখতে হবে।</p>
              <figure style={{ margin: '0 0 14px 0' }}>
                <img
                  src={IMAGES.directBootPendrive}
                  alt="USB flash drive সিলেক্ট করে Next দেওয়ার স্ক্রিন"
                  className="ws-guide-image"
                />
              </figure>
            </div>
          ) : (
            <div role="tabpanel" style={{ marginBottom: '16px' }}>
                        {/* ISO DOWNLOAD */}
                    <div className="ws-download-step" aria-labelledby="ws-download-step-title">
                        <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 5</span>
          <h3 className="ws-download-step-title" id="ws-download-step-title"> ISO Download</h3>
          <p className="ws-download-step-desc"> <strong>ISO file</strong> অপশনটি সিলেক্ট করে <strong>Next</strong> দিন।</p>
          <p className="ws-download-step-desc"> <strong>নোট:</strong> ISO ফাইল ডাউনলোডের পর Rufus সফটওয়্যার ব্যবহার করে পেনড্রাইভ বুটেবল করতে হবে।</p>
       
              <figure style={{ margin: '0 0 14px 0' }}>
                <img
                  src={IMAGES.downloadIso}
                  alt="ISO file সিলেক্ট করে Next দেওয়ার স্ক্রিন"
                  className="ws-guide-image"
                />
              </figure>
                    </div>


              {/* ৬: শুধু ISO Download সিলেক্ট করা থাকলেই Rufus-এর ধাপ দেখাবে */}

              <div className="Dhap-2 ">

                <div className="dhap-2-title"> 
                    <h3 className="ws-download-step-title" id="ws-download-step-title" style={{ fontSize: '28px' }}> ধাপ ২ : Rufus ব্যবহার করে পেনড্রাইভ বুটেবল করুন</h3>
                </div>

                <div className="dhap-2-steps ws-download-step" aria-labelledby="ws-download-step-title">
                     <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 1</span>
          <h3 className="ws-download-step-title" id="ws-download-step-title">
          Rufus সফটওয়্যারটি ডাউনলোড করুন
          </h3>
          <p className="ws-download-step-desc"> Rufus দিয়ে পেনড্রাইভ বুটেবল করতে চাইলে নিচের লিংক থেকে Rufus সফটওয়্যারটি ডাউনলোড করুন।
                  (Rufus-এর অফিসিয়াল ওয়েবসাইট থেকে ডাউনলোড করা নিরাপদ) </p>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '14px' }}>
                          <a className="ws-btn ws-btn-primary" href={OFFICIAL_LINKS.rufus} target="_blank" rel="noopener noreferrer">
                            Rufus ডাউনলোড করুন </a>
                     </div>

                 </div>

                    <div className="dhap-2-steps ws-download-step">
                     <span className="ws-step-arrow" aria-hidden="true">➜</span>
          <span className="ws-download-step-number">Step 2</span>
          <h3 className="ws-download-step-title" id="ws-download-step-title">
          ডাউনলোড হয়ে গেলে Double Click করে Rufus চালু করুন
          </h3>
          <p className="ws-download-step-desc"> ডাউনলোড হয়ে গেলে Double Click করে Rufus চালু করুন  </p>
          <p className="ws-download-step-desc">  note: Rufus সফটওয়্যারটি চালু করার জন্য Administrator অনুমতি চাইতে পারে, তাই নিশ্চিত করুন যে আপনি Administrator হিসেবে লগইন করেছেন। </p>
          <p className="ws-download-step-desc">  <strong>নোট:</strong> পেনড্রাইভ অবশ্যই পিসিতে লাগানো থাকতে হবে, কারণ পেনড্রাইভ ছাড়া <strong>Rufus</strong> কাজ করবে না। </p>
                 <ul className="ws-checklist" style={{ marginBottom: '12px' }}>
                  <li style={{ display: 'block', cursor: 'default' }}>
                    <strong>Device:</strong> আপনার পেনড্রাইভটি সিলেক্ট করুন।
                  </li>
                  <li style={{ display: 'block', cursor: 'default' }}>
                    <strong>Boot selection:</strong> <strong>SELECT</strong> বাটনে ক্লিক করে ডাউনলোড করা Windows ISO ফাইলটি দেখিয়ে দিন।
                  </li>
                  <li style={{ display: 'block', cursor: 'default' }}>
                    <strong>Partition scheme:</strong> নতুন পিসির জন্য <strong>GPT</strong> এবং পুরনো পিসির জন্য <strong>MBR</strong> রাখুন।
                  </li>
                  <li style={{ display: 'block', cursor: 'default' }}>
                    <strong>START:</strong> ক্লিক করে সতর্কতায় <strong>OK</strong> দিন। 
                  </li>
                </ul>

                 <figure style={{ margin: '0 0 14px 0' }}>
                  <img
                    src={IMAGES.rufus}
                    alt="Bootable ISO pendrive"
                    className="ws-guide-image"
                  />
                </figure>
                 </div>

                    <div className="dhap-2-steps ws-download-step">
             <h3 className="ws-download-step-title" id="ws-download-step-title"><strong>➜ READY</strong> লেখা উঠলে পেনড্রাইভ খুলুন।</h3>
                 <figure style={{ margin: '0 0 14px 0' }}>
                  <img
                    src={IMAGES.completerufusboot}
                    alt="Bootable ISO pendrive"
                    className="ws-guide-image"
                  />
                </figure>
                 </div>


            </div>
            </div>
          )}
        </section>

      </div>

      <div className="ws-alert ws-warning">
        <strong>সতর্কতা:</strong> পেনড্রাইভের বদলে ভুল করে এক্সটার্নাল হার্ডডিস্ক ধরলে সব ডাটা মুছে যাবে।
      </div>
    </section>
  );
}


