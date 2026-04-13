import { motion } from 'framer-motion';
import './Masterpieces.css';

export default function Masterpieces() {
  const handleTransition = (e, hash) => {
    e.preventDefault();
    window.dispatchEvent(new Event('cursor-zoom'));
    setTimeout(() => {
        window.location.hash = hash;
        setTimeout(() => window.dispatchEvent(new Event('cursor-reset')), 50);
    }, 1100);
  };

  const listItems = [
    { title: "SYS.01 // CYBERPUNK 2077: PHANTOM LIBERTY", price: "$29.99" },
    { title: "SYS.02 // BALDUR'S GATE 3", price: "$59.99" },
    { title: "SYS.03 // DRAGON'S DOGMA 2", price: "$69.99" },
  ];

  return (
    <section id="keys" className="game-section">
      <div className="sec-title-container">
        <h2 className="sec-title">ARSENAL // MASTERPIECES</h2>
        <span className="hud-line"></span>
      </div>
      
      <div className="hud-row">
        <motion.div 
            className="feature-bunker"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            <div className="fb-img"></div>
            <div className="fb-overlay">
                <div className="fb-scanlines"></div>
                <div className="fb-content">
                    <span className="hud-text blink mb-2 d-block">TARGET ACQUIRED</span>
                    <h3>ELDEN RING: SHADOW OF THE ERDTREE</h3>
                    <p className="hud-desc">AUTHORIZATION REQUIRED. PROCEED WITH ACQUISITION.</p>
                    <button className="brist-btn">EXECUTE</button>
                </div>
            </div>
            <div className="fb-brackets"></div>
        </motion.div>
        
        <div className="data-list">
            {listItems.map((item, idx) => (
                <motion.div 
                    key={idx} className="data-item cursor-pointer hover:bg-white/5 transition-colors"
                    onClick={() => window.dispatchEvent(new CustomEvent('add-xp', { detail: { amount: 150 } }))}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                >
                    <span className="d-title">{item.title} <span style={{ color: 'var(--color-primary)', fontSize: '0.75rem', marginLeft: '1rem' }}>[+150 XP]</span></span>
                    <span className="d-dots">.......................................................................................</span>
                    <span className="d-price">{item.price}</span>
                </motion.div>
            ))}
            <a href="#database-masterpieces" className="hud-link mt-4" style={{ alignSelf: 'flex-start' }} onClick={(e) => handleTransition(e, 'database-masterpieces')}>VIEW FULL DATABASE {">"}</a>
        </div>
      </div>
    </section>
  );
}
