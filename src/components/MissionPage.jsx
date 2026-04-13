import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './MissionPage.css';

export default function MissionPage() {
  const [lineIndex, setLineIndex] = useState(0);

  const handleTransition = (e, hash) => {
    e.preventDefault();
    window.dispatchEvent(new Event('cursor-zoom'));
    setTimeout(() => {
        window.location.hash = hash;
        setTimeout(() => window.dispatchEvent(new Event('cursor-reset')), 50);
    }, 1100);
  };

  const lines = [
    { text: "> ESTABLISHING SECURE CONNECTION...", delay: 1000 },
    { text: "> CONNECTION ESTABLISHED. UPLINK SECURED.", delay: 800 },
    { text: "> INITIATING A-PASS AUTHORIZATION PROTOCOL...", delay: 1500 },
    { text: "> BRUTE-FORCING NODE 01... [SUCCESS] -> +500 XP SIGN-UP BONUS UNLOCKED.", delay: 1500, type: "highlight" },
    { text: "> BRUTE-FORCING NODE 02... [SUCCESS] -> 0% HIDDEN TRANSACTION FEES GUARANTEED.", delay: 1500, type: "highlight" },
    { text: "> EXTRACTING NODE 03... [SUCCESS] -> LVL. 99 ELITE REWARDS TIER ACCESSED.", delay: 1500, type: "highlight" },
    { text: "> DECRYPTING NODE 04... [SUCCESS] -> ADVANCED FRAUD SHIELD ACTIVATED.", delay: 1500, type: "highlight" },
    { text: "> SYNCHRONIZING NODE 05... [SUCCESS] -> EXCLUSIVE SQUAD DROPS ENABLED.", delay: 1500, type: "highlight" },
    { text: "> 100% DATA RETRIEVAL COMPLETE.", delay: 1000 },
    { text: "> ACCESS GRANTED.", delay: 500, type: "success" }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (lineIndex < lines.length) {
      const timer = setTimeout(() => {
        setLineIndex(prev => prev + 1);
        if (lineIndex + 1 === lines.length) {
            window.dispatchEvent(new CustomEvent('add-xp', { detail: { amount: 500 } }));
        }
      }, lines[lineIndex].delay);
      return () => clearTimeout(timer);
    }
  }, [lineIndex]);

  return (
    <div className="terminal-page">
        <div className="crt-scanlines"></div>
        <div className="nav-abort">
            <a href="#" className="abort-btn" onClick={(e) => handleTransition(e, '')}>{"<"} ABORT MISSION</a>
        </div>
        
        <div className="terminal-container">
            {lines.slice(0, lineIndex).map((line, i) => (
                <motion.div 
                    key={i} 
                    className={`term-line ${line.type || ''}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    {line.text}
                </motion.div>
            ))}

            {lineIndex < lines.length && (
                <div className="term-line typing-cursor">
                    _
                </div>
            )}

            {lineIndex >= lines.length && (
                <motion.div 
                    className="mission-success-action"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    <a href="#register" className="brist-btn giant-btn">PROCEED TO APPLICATION</a>
                </motion.div>
            )}
        </div>
    </div>
  );
}
