import './index.css';
import { useState, useEffect } from 'react';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import News from './components/News';
import Footer from './components/Footer';
import XPWidget from './components/XPWidget';

// New Features
import Wallet from './components/Wallet';
import Rewards from './components/Rewards';
import Shop from './components/Shop';
import Profile from './components/Profile';

function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#wallet');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#wallet');
    };
    window.addEventListener('hashchange', handleHashChange);
    // Set initial redirect
    if (!window.location.hash) {
      window.location.hash = '#wallet';
    }
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderContent = () => {
      if (currentHash === '#wallet') return <Wallet />;
      if (currentHash === '#rewards') return <Rewards />;
      if (currentHash === '#shop') return <Shop />;
      if (currentHash === '#profile') return <Profile />;
      
      return <Wallet />;
  };

  return (
    <>
      <div className="scanlines" />
      <Cursor />
      <XPWidget />
      <News />
      <Navbar />
      <main>
        {renderContent()}
      </main>
      <Footer />
    </>
  );
}

export default App;
