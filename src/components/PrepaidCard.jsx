import { motion, useMotionValue, useTransform } from 'framer-motion';
import './PrepaidCard.css';

export default function PrepaidCard() {
  const features = [
    { stat: "+500 XP", desc: "INSTANT SIGN-UP BONUS" },
    { stat: "0% LAG", desc: "ZERO HIDDEN TRANSACTION FEES" },
    { stat: "LVL. 99", desc: "ELITE TIER REWARDS UNLOCKED" },
    { stat: "SHIELD", desc: "ADVANCED FRAUD PROTECTION" },
  ];

  // 3D Tilt Effect
  const x = useMotionValue(200);
  const y = useMotionValue(125);

  const rotateX = useTransform(y, [0, 250], [15, -15]);
  const rotateY = useTransform(x, [0, 400], [-15, 15]);

  function handleMouse(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  }

  function handleMouseLeave() {
    x.set(200);
    y.set(125);
  }

  const handleQuestAccept = (e) => {
    e.preventDefault();
    window.dispatchEvent(new Event('cursor-zoom'));
    setTimeout(() => {
        window.location.hash = 'apply-mission';
        setTimeout(() => window.dispatchEvent(new Event('cursor-reset')), 50);
    }, 1100);
  };

  return (
    <section id="prepaid" className="game-section">
      <div className="sec-title-container">
        <h2 className="sec-title">UPGRADE // ARSENAL PASS</h2>
        <span className="hud-line"></span>
      </div>

      <div className="card-showcase-container">
        {/* Floating Gamified Card */}
        <div className="card-visual-wrapper">
          <motion.div 
            className="virtual-card"
            style={{ rotateX, rotateY, perspective: 1000 }}
            onMouseMove={handleMouse}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
             <div className="v-card-inner">
                <div className="v-card-chip"></div>
                <div className="v-card-logo">AQUBEXP</div>
                <div className="v-card-number">**** **** **** 2077</div>
                <div className="v-card-name">PLAYER_ONE</div>
                <div className="v-card-glow"></div>
             </div>
          </motion.div>
        </div>

        {/* Gamified Features & CTA */}
        <div className="card-intel">
            <h3 className="intel-title glitch" data-text="UNLOCK ELITE STATUS">UNLOCK ELITE STATUS</h3>
            <p className="hud-desc mb-4">Equip the ultimate financial weapon. The AqubeXP Arsenal Pass grants you exclusive drops, zero-fee global transactions, and raw purchasing power.</p>
            
            <div className="stats-grid">
                {features.map((f, i) => (
                    <motion.div 
                        key={i} 
                        className="stat-box"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15 }}
                    >
                        <span className="stat-val">{f.stat}</span>
                        <span className="stat-desc">{f.desc}</span>
                    </motion.div>
                ))}
            </div>

            <div className="quest-action mt-8">
                <a href="#apply-mission" className="brist-btn" onClick={handleQuestAccept}>ACCEPT QUEST // PRE-APPLY</a>
                <div className="action-hint"><span className="blip"></span> SPOTS REMAINING: 1,337</div>
            </div>
        </div>
      </div>
    </section>
  );
}
