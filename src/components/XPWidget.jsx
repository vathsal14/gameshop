import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import './XPWidget.css';

export default function XPWidget() {
  const { xp, level } = useAppContext();
  const targetXp = level * 1000;
  const [showModal, setShowModal] = useState(false);
  const [levelUpTriggered, setLevelUpTriggered] = useState(false);
  const [floatingBadges, setFloatingBadges] = useState([]);

  useEffect(() => {
    let lastXp = xp;
    
    const handleAddXp = (e) => {
        const amount = e.detail.amount;
        // Create Floating Badge
        const id = Date.now() + Math.random();
        setFloatingBadges(prev => [...prev, { id, amount }]);
        
        // Remove badge after animation
        setTimeout(() => {
          setFloatingBadges(prev => prev.filter(b => b.id !== id));
        }, 1500);
        
        // Fake previous XP for level up check based on context
        // This is a simulated check as context handles actual level
        if (Math.floor(lastXp/1000) < Math.floor((lastXp + amount)/1000)) {
            setTimeout(() => setLevelUpTriggered(true), 1200);
        }
        lastXp += amount;
    };

    window.addEventListener('add-xp', handleAddXp);
    return () => window.removeEventListener('add-xp', handleAddXp);
  }, []);

  const displayProgress = ((xp % 1000) / 1000) * 100;

  return (
    <>
      <div className="xp-widget-container" onClick={() => setShowModal(true)}>
          <div className="xp-avatar relative">
              <span className="lvl-badge">LVL {level}</span>
              {/* Floating Badges Area */}
              <AnimatePresence>
                {floatingBadges.map(badge => (
                  <motion.div 
                    key={badge.id}
                    className="floating-badge text-neon-cyan font-bold font-mono absolute text-lg whitespace-nowrap"
                    initial={{ y: 0, opacity: 1, scale: 1 }}
                    animate={{ y: -50, opacity: 0, scale: 1.5 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                  >
                    +{Math.floor(badge.amount)} XP
                  </motion.div>
                ))}
              </AnimatePresence>
          </div>
          <div className="xp-info">
              <div className="xp-header">
                <span className="xp-name">PLAYER_ONE</span>
                <span className="xp-numbers">{xp.toLocaleString()} XP</span>
              </div>
              <div className="xp-bar-bg">
                <motion.div 
                    className="xp-bar-fill" 
                    initial={{ width: `${displayProgress}%` }}
                    animate={{ width: `${displayProgress}%` }}
                    transition={{ type: 'spring', damping: 20 }}
                />
              </div>
          </div>
      </div>

      {/* Epic Level Modal Reveal */}
      <AnimatePresence>
      { levelUpTriggered && (
          <div className="lvl-up-overlay">
              <motion.div 
                  className="lvl-up-box"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
              >
                 <h2 className="glitch text-4xl text-neon-cyan mb-2">LEVEL UP SECURED!</h2>
                 <p className="text-xl text-white mb-6" style={{ fontFamily: 'var(--font-mono)' }}>MILESTONE REACHED: LEVEL {level}</p>
                 <div className="reward-box">
                    <h3 className="text-neon-red mb-2" style={{ letterSpacing: '2px', fontWeight: 'bold' }}>++ LEVEL REWARD UNLOCKED ++</h3>
                    <p className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem' }}>500 BONUS XP</p>
                    <p className="text-sm text-gray-400 mb-4" style={{ fontFamily: 'var(--font-mono)' }}>Enjoy your enhanced status.</p>
                 </div>
                 <button className="brist-btn mt-6 sys-btn" onClick={() => setLevelUpTriggered(false)}>CONTINUE</button>
              </motion.div>
          </div>
      )}

      {/* Passive Progression Path Modal */}
      { showModal && !levelUpTriggered && (
          <motion.div className="profile-modal-overlay" onClick={() => setShowModal(false)} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
             <motion.div className="profile-modal" onClick={e => e.stopPropagation()} initial={{y:50}} animate={{y:0}} exit={{y:50}}>
                 <h2 className="text-2xl text-neon-cyan font-heading mb-4" style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', borderBottom: '1px solid var(--color-primary)', paddingBottom: '1rem' }}>AQUBEXP IDENTITY</h2>
                 <div className="progression-path" style={{ textAlign: 'left', marginTop: '2rem' }}>
                    <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-primary)' }}>CURRENT STATUS: LEVEL {level}</p>
                    <div className="upcoming-reward mt-4 p-4 bg-black/50" style={{ border: '1px dashed var(--color-secondary)', padding: '1.5rem', marginTop: '1.5rem' }}>
                        <p className="text-neon-red text-sm font-mono tracking-widest mb-1" style={{ color: 'var(--color-secondary)', fontFamily: 'var(--font-mono)', letterSpacing: '4px' }}>LVL {level + 1} SECRETS</p>
                        <p className="text-white text-lg" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', margin: '0.5rem 0' }}>REACH NEXT LEVEL FOR REWARDS</p>
                        <p className="text-gray-400 text-xs mt-2" style={{ fontFamily: 'var(--font-mono)' }}>{targetXp - xp > 0 ? `${targetXp - xp} XP REMAINING TO UNLOCK` : 'UNLOCKED'}</p>
                    </div>
                 </div>
             </motion.div>
          </motion.div>
      )}
      </AnimatePresence>
    </>
  );
}
