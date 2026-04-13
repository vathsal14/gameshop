import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { ShoppingCart, Zap, Package, Star, Filter, Tag } from 'lucide-react';
import './Shop.css';

export default function Shop() {
  const { walletBalance, xp, spendFunds, redeemXp, vaultItems } = useAppContext();
  const [activeTab, setActiveTab] = useState('SHOP');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour for flash sale

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(prev => (prev > 0 ? prev - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const categories = ['ALL', 'CURRENCY', 'GAME KEYS', 'VOUCHERS'];

  const shopItems = [
    { id: 'vp1', title: 'VALORANT_POINTS_1000', price: 800, img: 'https://images.unsplash.com/photo-1616568196160-59be615d5fbe?w=400&q=80', originalPrice: 900, rating: 4.8, category: 'CURRENCY', stock: 12 },
    { id: 'xgp1', title: 'GAME_PASS_ULT_1M', price: 549, img: 'https://images.unsplash.com/photo-1605901309584-818e25960b8f?w=400&q=80', originalPrice: 600, rating: 4.9, category: 'GAME KEYS', stock: 45 },
    { id: 'sw1', title: 'STEAM_WALLET_₹1000', price: 950, img: 'https://images.unsplash.com/photo-1616422285623-149eb0bdad23?w=400&q=80', originalPrice: 1000, rating: 4.7, category: 'CURRENCY', stock: 8 },
    { id: 'vp2', title: 'MINECRAFT_JAVA_ED', price: 1999, img: 'https://images.unsplash.com/photo-1627031175654-e0638ceba88a?w=400&q=80', originalPrice: 2499, rating: 5.0, category: 'GAME KEYS', stock: 100 },
  ];

  const filteredItems = activeCategory === 'ALL' ? shopItems : shopItems.filter(i => i.category === activeCategory);

  const redemptionItems = [
    { id: 'rx1', title: 'STEAM ₹500 VOUCHER', xpCost: 5000, code: 'STEAM-500-XRQ2' },
    { id: 'rx2', title: 'AMAZON PAY ₹250', xpCost: 2500, code: 'AMZN-250-PQ9L' },
    { id: 'rx3', title: 'EPIC GAMES $10 GIFT', xpCost: 8000, code: 'EPIC-10-MZN8' },
  ];

  const handleBuy = (item) => {
    if (spendFunds(item.price, `Purchased ${item.title}`)) {
      alert(`Successfully purchased ${item.title}!`);
    } else {
      alert('Insufficient wallet balance!');
    }
  };

  const handleRedeem = (item) => {
    if (redeemXp(item.xpCost, item.title, item.code)) {
      alert(`Successfully redeemed ${item.title}!`);
    } else {
      alert('Not enough XP!');
    }
  };

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    alert('Code copied!');
  };

  return (
    <section className="shop-section">
      <div className="container">
        <header className="shop-header mb-8">
           <motion.h2 
            className="section-title text-neon-cyan glitch" 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            NEXUS_MARKET_V4.0
          </motion.h2>

          {/* Flash Sale Banner */}
          <motion.div 
            className="flash-sale-banner mt-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-4">
              <Zap size={20} className="text-neon-red animate-pulse" />
              <span className="font-heading text-xs tracking-widest text-white underline">FLASH_SALE_LIVE</span>
              <span className="font-mono text-neon-red font-bold text-lg ml-auto">{formatTime(timeLeft)}</span>
            </div>
          </motion.div>
        </header>

        <div className="shop-main-layout">
          {/* Sidebar / Filters */}
          <aside className="shop-sidebar">
             <div className="shop-nav mb-8">
              {['SHOP', 'REDEEM', 'VAULT'].map(tab => (
                <button 
                  key={tab} 
                  className={`shop-tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => { setActiveTab(tab); setActiveCategory('ALL'); }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === 'SHOP' && (
              <div className="category-list mt-8">
                <p className="font-mono text-[10px] text-gray-500 mb-4 px-2 uppercase tracking-[3px]">FILTER_SETS</p>
                {categories.map(c => (
                  <button 
                    key={c} 
                    className={`cat-btn ${activeCategory === c ? 'active' : ''}`}
                    onClick={() => setActiveCategory(c)}
                  >
                    <Filter size={12} className="opacity-40" />
                    <span>{c}</span>
                  </button>
                ))}
              </div>
            )}
          </aside>

          <div className="shop-content">
            <AnimatePresence mode="wait">
              {activeTab === 'SHOP' && (
                <motion.div 
                  key="SHOP"
                  className="shop-grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {filteredItems.map(item => (
                    <div key={item.id} className="shop-item group">
                      <div className="shop-img-wrapper">
                        <img src={item.img} alt={item.title} className="shop-img" />
                        <div className="item-overlay">
                          <button className="preview-btn font-mono text-[9px]">PREVIEW_METADATA</button>
                        </div>
                        <div className="discount-tag">-{Math.round((1 - item.price/item.originalPrice)*100)}%</div>
                      </div>
                      <div className="shop-details">
                        <div className="flex justify-between items-start mb-2">
                           <h4 className="font-heading text-sm text-white leading-tight uppercase">{item.title}</h4>
                           <div className="flex items-center text-[10px] text-yellow-500 gap-1">
                             <Star size={10} fill="currentColor" />
                             <span>{item.rating}</span>
                           </div>
                        </div>
                        
                        <div className="flex justify-between items-end mt-4 pt-4 border-t border-white/5">
                          <div>
                            <span className="block text-[9px] text-gray-500 font-mono line-through">₹{item.originalPrice}</span>
                            <span className="text-neon-cyan font-bold text-lg font-mono">₹{item.price}</span>
                          </div>
                          <button className="buy-fab" onClick={() => handleBuy(item)}>
                            <ShoppingCart size={16} />
                          </button>
                        </div>
                        <div className="stock-info mt-3 flex justify-between items-center opacity-40">
                          <span className="text-[8px] font-mono">STOCK_STATUS</span>
                          <span className="text-[8px] font-bold font-mono">{item.stock > 10 ? 'IN_STOCK' : 'CRITICAL_LOW'}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'REDEEM' && (
                <motion.div 
                  key="REDEEM"
                  className="shop-grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {redemptionItems.map(item => (
                    <div key={item.id} className="shop-item redeem-item">
                      <div className="redeem-icon">
                        <Tag size={48} className="text-neon-red opacity-80" />
                      </div>
                      <div className="shop-details text-center">
                        <h4 className="font-heading text-sm mb-4 text-white uppercase">{item.title}</h4>
                        <p className="font-mono text-neon-red font-bold text-xl mb-6">{item.xpCost} XP</p>
                        <button className="sys-btn secondary w-full" onClick={() => handleRedeem(item)}>
                          REDEEM_NODE
                        </button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'VAULT' && (
                <motion.div 
                  key="VAULT"
                  className="vault-grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {vaultItems.length === 0 ? (
                    <div className="text-center font-mono text-gray-500 py-20 vault-empty border border-dashed border-white/10">
                      DIGITAL_VAULT_EMPTY // NO_KEYS_FOUND
                    </div>
                  ) : (
                    vaultItems.map(item => (
                      <div key={item.id} className="vault-item flex items-center gap-6">
                        <div className="w-12 h-12 bg-neon-cyan/10 flex items-center justify-center border border-neon-cyan/30 text-neon-cyan">
                          <Package size={24} />
                        </div>
                        <div className="flex-1">
                          <div className="vault-header">
                            <span className="vault-title uppercase text-sm font-heading">{item.title}</span>
                            <span className="vault-date text-[10px] opacity-40">{new Date(item.date).toLocaleDateString()}</span>
                          </div>
                          <div className="vault-code-area mt-4 bg-black/60 p-3 flex justify-between items-center border border-white/5">
                            <span className="vault-code font-mono text-lg tracking-[5px] text-neon-cyan">{item.code}</span>
                            <button className="copy-btn text-[10px] font-bold" onClick={() => copyToClipboard(item.code)}>COPY_DATA</button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
