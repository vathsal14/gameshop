import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import './Provisions.css';

const TiltCard = ({ c, i }) => {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [15, -15]), { damping: 20, stiffness: 150 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-15, 15]), { damping: 20, stiffness: 150 });
  
  const glareX = useSpring(useTransform(x, [0, 1], [-100, 200]), { damping: 30, stiffness: 200 });
  const glareY = useSpring(useTransform(y, [0, 1], [-100, 200]), { damping: 30, stiffness: 200 });
  const glareOpacity = useTransform(x, [0, 0.5, 1], [0, 0.8, 0]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div 
      className="supply-crate"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.1 }}
      onClick={() => window.dispatchEvent(new CustomEvent('add-xp', { detail: { amount: 50 } }))}
    >
      <motion.div 
        className="crate-glare" 
        style={{ 
          background: `radial-gradient(circle at center, rgba(15,240,252,0.8) 0%, transparent 60%)`,
          x: glareX,
          y: glareY,
          opacity: glareOpacity
        }} 
      />
      <div className="crate-top" style={{ transform: "translateZ(30px)" }}>
          <span className="hud-text">CRATE_ID: {4092 + i}</span>
          <div className="blip"></div>
      </div>
      <div className="crate-center" style={{ transform: "translateZ(60px)", pointerEvents: 'none' }}>
          <h3>{c}</h3>
      </div>
      <div className="crate-bottom" style={{ transform: "translateZ(30px)" }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
              <div className="secure-badge" style={{ fontSize: '0.7rem' }}>SECURE.LINK</div>
              <span style={{ color: 'var(--color-primary)', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>+50 XP</span>
          </div>
      </div>
    </motion.div>
  );
};

export default function Provisions() {
  const handleTransition = (e, hash) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('cursor-zoom', { detail: { x: e.clientX, y: e.clientY } }));
    setTimeout(() => {
        window.location.hash = hash;
        setTimeout(() => window.dispatchEvent(new Event('cursor-reset')), 50);
    }, 1100);
  };

  const brands = ["STEAM.SYS", "PSN.NET", "XBOX.CORE", "NINTENDO.OS", "BLIZZARD.DEV"];
  const cards = ["STEAM WALLET", "PLAYSTATION NETWORK", "XBOX LIVE", "NINTENDO ESHOP"];

  return (
    <section id="giftcards" className="game-section">
      <div className="sec-title-container">
        <h2 className="sec-title">SUPPLY // PROVISIONS</h2>
        <span className="hud-line"></span>
      </div>
      
      <div className="tech-marquee mb-4">
        {[1, 2].map((idx) => (
          <div key={idx} className="tm-content">
            {brands.map((b, i) => (
               <div key={i} className="tm-item">
                  <span className="tm-bracket">[</span>
                  <span>{b}</span>
                  <span className="tm-bracket">]</span>
               </div>
            ))}
          </div>
        ))}
      </div>
      
      <div className="supply-grid">
        {cards.map((c, i) => (
          <TiltCard key={i} c={c} i={i} />
        ))}
      </div>
      <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center' }}>
         <a href="#database-supply" className="brist-btn" onClick={(e) => handleTransition(e, 'database-supply')}>ACCESS FULL DATABASE</a>
      </div>
    </section>
  );
}
