import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import './Hero.css';

export default function Hero() {
  const [text, setText] = useState('');
  const fullText = "SYSTEM INITIALIZED... CONNECTION SECURE.";
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);

  const rotateX = useSpring(useTransform(mouseY, [0, typeof window !== 'undefined' ? window.innerHeight : 1000], [15, -15]), { damping: 30, stiffness: 200 });
  const rotateY = useSpring(useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], [-15, 15]), { damping: 30, stiffness: 200 });

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  return (
    <section className="hero-hud" onMouseMove={handleMouseMove}>
      <div className="hud-overlay">
         <div className="corner top-left"></div>
         <div className="corner top-right"></div>
         <div className="corner bottom-left"></div>
         <div className="corner bottom-right"></div>
      </div>
      
      <motion.div 
        className="hero-3d-wrapper"
        style={{ 
            rotateX, 
            rotateY, 
            transformStyle: "preserve-3d"
        }}
      >
        <div className="hero-content" style={{ transform: "translateZ(50px)" }}>
          <motion.div className="hud-text blink mb-4" style={{ transform: "translateZ(80px)" }}>_STATUS: {text}</motion.div>
          <motion.h1 
              className="hero-title glitch" 
              data-text="UPGRADE YOUR ARSENAL"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              style={{ transform: "translateZ(120px)" }}
          >
            UPGRADE YOUR <span className="red-glow">ARSENAL</span>
          </motion.h1>
          <p className="hero-sub mt-4" style={{ transform: "translateZ(60px)" }}>SECURE DIRECT ACCESS TO PREMIUM IN-GAME ASSETS, KEYS, AND DATA CHIPS.</p>
          
          <div className="hero-actions mt-8" style={{ transform: "translateZ(100px)" }}>
             <a href="#giftcards" className="brist-btn">ACCESS DATABASE</a>
          </div>
        </div>
      </motion.div>
      
      <div className="bg-canvas">
         <div className="video-placeholder"></div>
         <div className="tech-grid-overlay"></div>
      </div>
    </section>
  );
}
