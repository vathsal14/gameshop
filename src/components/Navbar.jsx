import { motion } from 'framer-motion';
import './Navbar.css';

export default function Navbar() {
  return (
    <motion.nav 
      className="hud-navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="nav-left">
        <div className="nav-brand">
          <img src="/logo.png" alt="" className="nav-logo" />
          <span>AQUBEXP</span>
        </div>
        <span className="hud-text hide-mobile ml-4">SYS.VER.9.4.2</span>
      </div>
      
      <div className="nav-links">
        <a href="#wallet" className="nav-link"><span>WALLET</span></a>
        <a href="#rewards" className="nav-link"><span>REWARDS</span></a>
        <a href="#shop" className="nav-link"><span>SHOP</span></a>
        <a href="#profile" className="nav-link"><span>PROFILE</span></a>
      </div>
      
      <div className="nav-right">
        <a href="#wallet" className="sys-btn">
          <span>PAY NOW</span>
        </a>
      </div>
    </motion.nav>
  );
}
