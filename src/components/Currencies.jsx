import { motion } from 'framer-motion';
import './Currencies.css';

export default function Currencies() {
  const handleTransition = (e, hash) => {
    e.preventDefault();
    window.dispatchEvent(new Event('cursor-zoom'));
    setTimeout(() => {
        window.location.hash = hash;
        setTimeout(() => window.dispatchEvent(new Event('cursor-reset')), 50);
    }, 1100);
  };

  const cards = [
    { title: "APEX COINS", price: "$9.99", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop" },
    { title: "VP [VALORANT]", price: "$4.99", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop" },
    { title: "V-BUCKS", price: "$7.99", img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800&auto=format&fit=crop" }
  ];

  return (
    <section id="currencies" className="game-section">
      <div className="sec-title-container">
        <h2 className="sec-title">DATA.EXCHANGE // CURRENCIES</h2>
        <span className="hud-line"></span>
      </div>
      <div className="cards-grid">
        {cards.map((card, idx) => (
          <motion.div 
            key={idx} 
            className="tilt-card" 
            onClick={() => window.dispatchEvent(new CustomEvent('add-xp', { detail: { amount: 100 } }))}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: idx * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="card-image-wrapper">
              <img src={card.img} alt={card.title} className="card-image" />
              <div className="card-overlay-scan"></div>
            </div>
            <div className="card-info">
              <span className="card-title">{card.title}</span>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="card-price">{card.price}</span>
                <span style={{ color: 'var(--color-primary)', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>+100 XP</span>
              </div>
            </div>
            <div className="corner-acc tl"></div><div className="corner-acc br"></div>
            <div className="scan-highlight"></div>
          </motion.div>
        ))}
      </div>
      <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center' }}>
         <a href="#database-currencies" className="brist-btn" onClick={(e) => handleTransition(e, 'database-currencies')}>ACCESS FULL DATABASE</a>
      </div>
    </section>
  );
}
