import './Footer.css';

export default function Footer() {
  return (
    <footer className="hud-footer">
        <div className="footer-top">
            <div className="footer-brand">
                <img src="/logo.png" alt="" className="footer-logo" />
                <div className="brand-text">
                    <h2>AQUBEXP</h2>
                    <span className="hud-text">TERMINAL // EST. 2026</span>
                </div>
            </div>
            <div className="footer-links">
                <div className="link-col">
                    <h4>SYSTEM.DIRS</h4>
                    <a href="#currencies">{">"} CURRENCY</a>
                    <a href="#keys">{">"} ARSENAL</a>
                    <a href="#giftcards">{">"} SUPPLY</a>
                </div>
                <div className="link-col">
                    <h4>COMMS.NET</h4>
                    <a href="#about">{">"} ABOUT</a>
                    <a href="#support">{">"} SUPPORT</a>
                    <a href="#terms">{">"} EULA</a>
                </div>
            </div>
        </div>
        <div className="footer-bottom">
            <span className="hud-text">STATUS: SECURE // CONNECTED</span>
            <span>&copy; 2026 AQUBEXP. ALL RIGHTS RESERVED.</span>
            <span className="hud-text">ENGINE: ANTIGRAVITY STUDIO</span>
        </div>
    </footer>
  );
}
