import { useEffect } from 'react';
import { motion } from 'framer-motion';
import './MissionPage.css';
import './Masterpieces.css';

export default function DatabasePage({ category }) {
  useEffect(() => window.scrollTo(0,0), []);

  const handleTransition = (e, hash) => {
    e.preventDefault();
    window.dispatchEvent(new Event('cursor-zoom'));
    setTimeout(() => {
        window.location.hash = hash;
        setTimeout(() => window.dispatchEvent(new Event('cursor-reset')), 50);
    }, 1100);
  };
  
  let title = "DATABASE";
  let items = [];

  if (category === 'currencies') {
    title = "DATA.EXCHANGE // FULL CURRENCY DATABASE";
    items = [
      { name: "APEX COINS [1000]", price: "$9.99" },
      { name: "APEX COINS [2150]", price: "$19.99" },
      { name: "APEX COINS [4350]", price: "$39.99" },
      { name: "VALORANT POINTS [475]", price: "$4.99" },
      { name: "VALORANT POINTS [1000]", price: "$9.99" },
      { name: "VALORANT POINTS [2050]", price: "$19.99" },
      { name: "V-BUCKS [1000]", price: "$7.99" },
      { name: "V-BUCKS [2800]", price: "$19.99" },
      { name: "COD POINTS [1100]", price: "$9.99" },
      { name: "COD POINTS [2400]", price: "$19.99" },
      { name: "ROBUX [800]", price: "$9.99" },
      { name: "MINECRAFT COINS [1720]", price: "$9.99" }
    ];
  } else if (category === 'supply') {
    title = "SUPPLY // FULL PROVISIONS DATABASE";
    items = [
      { name: "STEAM WALLET CODE [$10]", price: "$10.00" },
      { name: "STEAM WALLET CODE [$20]", price: "$20.00" },
      { name: "STEAM WALLET CODE [$50]", price: "$50.00" },
      { name: "PSN NETWORK CARD [$10]", price: "$10.00" },
      { name: "PSN NETWORK CARD [$25]", price: "$25.00" },
      { name: "PSN NETWORK CARD [$50]", price: "$50.00" },
      { name: "XBOX LIVE GIFT CARD [$15]", price: "$15.00" },
      { name: "XBOX GAME PASS [1 MONTH]", price: "$14.99" },
      { name: "NINTENDO ESHOP [$20]", price: "$20.00" },
      { name: "NINTENDO ESHOP [$50]", price: "$50.00" },
      { name: "BLIZZARD BATTLE.NET [$20]", price: "$20.00" },
      { name: "ROBLOX GIFT CARD [$10]", price: "$10.00" }
    ];
  } else if (category === 'masterpieces') {
    title = "ARSENAL // FULL MASTERPIECES DATABASE";
    items = [
      { name: "CYBERPUNK 2077", price: "$29.99" },
      { name: "CYBERPUNK 2077: PHANTOM LIBERTY", price: "$29.99" },
      { name: "BALDUR'S GATE 3", price: "$59.99" },
      { name: "DRAGON'S DOGMA 2", price: "$69.99" },
      { name: "ELDEN RING: SHADOW OF THE ERDTREE", price: "$39.99" },
      { name: "HELLDIVERS 2", price: "$39.99" },
      { name: "FINAL FANTASY VII REBIRTH", price: "$69.99" },
      { name: "ARMORED CORE VI", price: "$59.99" },
      { name: "TEKKEN 8", price: "$69.99" },
      { name: "STREET FIGHTER 6", price: "$59.99" },
      { name: "STARFIELD", price: "$49.99" },
      { name: "GHOST OF TSUSHIMA", price: "$39.99" }
    ];
  }

  return (
    <div className="terminal-page">
        <div className="crt-scanlines"></div>
        <div className="nav-abort">
            <a href="#" className="abort-btn" onClick={(e) => handleTransition(e, '')}>{"<"} RETURN TO MAIN HUB</a>
        </div>
        
        <div className="terminal-container">
            <h2 className="intel-title mb-4" style={{ fontFamily: 'var(--font-heading)' }}>{title}</h2>
            <div className="hud-line" style={{ height: '2px', background: 'var(--color-primary)', boxShadow: 'var(--ui-glow)', marginBottom: '3rem' }}></div>
            
            <div className="data-list">
                {items.map((item, idx) => (
                    <motion.div 
                        key={idx} className="data-item"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                    >
                        <span className="d-title" style={{ color: 'var(--color-text)' }}>{item.name}</span>
                        <span className="d-dots">......................................................................................................................</span>
                        <span className="d-price" style={{ color: 'var(--color-secondary)' }}>{item.price}</span>
                    </motion.div>
                ))}
            </div>

            <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center' }}>
               <a href="#" className="brist-btn" onClick={(e) => handleTransition(e, '')}>EXIT DATABASE</a>
            </div>
        </div>
    </div>
  );
}
