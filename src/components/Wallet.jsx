import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { TrendingUp, Shield, Users, CreditCard, Lock, Eye, EyeOff } from 'lucide-react';
import './Wallet.css';

export default function Wallet() {
  const { walletBalance, addFunds, virtualCards, transactions, spendingStats } = useAppContext();
  const [fundingAmount, setFundingAmount] = useState('');
  const [showCardDetails, setShowCardDetails] = useState(false);
  const [showUpiScan, setShowUpiScan] = useState(false);
  
  const [securitySettings, setSecuritySettings] = useState({
    international: true,
    tapAndPay: false,
    onlineUsage: true
  });

  const predefinedAmounts = [100, 500, 1000, 5000];

  const handleAddFunds = () => {
    if (fundingAmount && !isNaN(fundingAmount) && Number(fundingAmount) > 0) {
      addFunds(Number(fundingAmount));
      setFundingAmount('');
      setShowUpiScan(false);
      alert(`₹${fundingAmount} added to wallet successfully!`);
    } else {
      alert('Please enter a valid amount.');
    }
  };

  const activeCard = virtualCards[0];

  const maxSpend = Math.max(...spendingStats.map(s => s.amount), 1);

  return (
    <section className="wallet-section">
      <div className="container">
        <motion.h2 
          className="section-title text-neon-cyan glitch mb-8" 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          CORE_FINANCIAL_HUB
        </motion.h2>

        <div className="wallet-grid">
          {/* Main Balance Card */}
          <motion.div 
            className="wallet-card main-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="card-label">AVAILABLE_SYSTEM_CREDITS</h3>
              <Users size={16} className="text-neon-cyan opacity-40" />
            </div>
            <div className="balance-amount">₹{walletBalance.toLocaleString()}</div>
            
            <div className="action-buttons mt-8 grid grid-cols-2 gap-4">
              <button className="sys-btn" onClick={() => setShowUpiScan(!showUpiScan)}>
                [ ADD_FUNDS ]
              </button>
              <button className="sys-btn secondary">
                [ SEND_CASH ]
              </button>
            </div>
            
            {showUpiScan && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="upi-scan-area mt-6">
                <div className="upi-qr-placeholder">
                  <div className="scan-line"></div>
                </div>
                <div className="fund-inputs">
                  <div className="preset-amounts">
                    {predefinedAmounts.map(amt => (
                      <button key={amt} className="preset-btn" onClick={() => setFundingAmount(amt.toString())}>
                        ₹{amt}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <input 
                      type="number" 
                      placeholder="CUSTOM_AMT" 
                      value={fundingAmount}
                      onChange={(e) => setFundingAmount(e.target.value)}
                      className="custom-input flex-1"
                    />
                    <button className="sys-btn" onClick={handleAddFunds}>GO</button>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Virtual Card */}
          <motion.div 
            className="wallet-card virtual-card-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="card-label m-0">PLATINUM_VIRTUAL_V1</h3>
              <button className="text-neon-cyan" onClick={() => setShowCardDetails(!showCardDetails)}>
                {showCardDetails ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            
            {activeCard && (
              <div className={`v-card ${showCardDetails ? 'revealed' : ''}`}>
                <div className="v-card-top">
                  <span className="v-card-logo font-heading">NEXUS_PAY</span>
                  <div className="w-8 h-8 rounded-full bg-neon-red/20 border border-neon-red" />
                </div>
                <div className="v-card-number">
                  {showCardDetails ? activeCard.number : '4111 22** **** 4444'}
                </div>
                <div className="v-card-bottom">
                  <div>
                    <span className="v-label">EXPIRES</span>
                    <span className="v-value">{showCardDetails ? activeCard.expiry : '**/**'}</span>
                  </div>
                  <div>
                    <span className="v-label">CVV_NODE</span>
                    <span className="v-value">{showCardDetails ? activeCard.cvv : '***'}</span>
                  </div>
                </div>
              </div>
            )}
            
            <div className="card-security-toggles mt-6 flex flex-col gap-3">
              <label className="security-toggle">
                <span>ONLINE_USAGE_PROTOCOL</span>
                <input type="checkbox" checked={securitySettings.onlineUsage} onChange={() => setSecuritySettings(s => ({...s, onlineUsage: !s.onlineUsage}))} />
              </label>
              <label className="security-toggle">
                <span>INTL_SECURE_MODE</span>
                <input type="checkbox" checked={securitySettings.international} onChange={() => setSecuritySettings(s => ({...s, international: !s.international}))} />
              </label>
            </div>
          </motion.div>

          {/* Analytics Card */}
          <motion.div 
            className="wallet-card analytics-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="card-label m-0">OUTFLOW_ANALYTICS</h3>
              <TrendingUp size={16} className="text-neon-cyan" />
            </div>
            
            <div className="viz-container">
              <div className="graph-bars">
                {spendingStats.map((s, i) => (
                  <div key={i} className="graph-col">
                    <motion.div 
                      className="bar-fill"
                      initial={{ height: 0 }}
                      animate={{ height: `${(s.amount / maxSpend) * 100}%` }}
                      transition={{ delay: 0.5 + (i * 0.1) }}
                    />
                    <span className="bar-label">{s.day}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="font-mono text-[10px] text-gray-500 mt-6 leading-relaxed">
              * RAW_DATA_SYNC_ACTIVE: Aggregated spending patterns analyzed across gaming and node protocols.
            </p>
          </motion.div>

          {/* Transaction History (Lower Left) */}
          <motion.div 
            className="wallet-card history-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="card-label">DATA_TRANSFERS</h3>
            <div className="transaction-list">
              {transactions.length > 0 ? transactions.slice(0, 4).map(tx => (
                <div key={tx.id} className="tx-item">
                  <div className="flex items-center gap-3">
                    <div className={`tx-icon-dot ${tx.type}`} />
                    <div className="tx-info">
                      <span className="tx-desc uppercase">{tx.desc}</span>
                      <span className="tx-date font-mono opacity-50">{new Date(tx.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className={`tx-amount font-mono ${tx.type}`}>
                    {tx.type === 'credit' ? '+' : '-'}₹{tx.amount}
                  </div>
                </div>
              )) : (
                <div className="text-gray-500 font-mono py-4 border border-dashed border-gray-800 text-center text-xs">NO_ENTRIES_AVAILABLE</div>
              )}
            </div>
          </motion.div>

          {/* Quick Pay Contacts */}
          <motion.div 
            className="wallet-card contacts-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="card-label">SQUAD_NODES</h3>
            <div className="flex flex-col gap-4">
              {[
                { name: 'KAYO_88', status: 'ONLINE', avatar: 'K' },
                { name: 'SAGE_H', status: 'OFFLINE', avatar: 'S' },
                { name: 'CYPHER', status: 'ONLINE', avatar: 'C' }
              ].map((c, i) => (
                <div key={i} className="contact-row flex justify-between items-center group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-neon-cyan/10 border border-neon-cyan/30 rounded flex items-center justify-center font-heading text-neon-cyan group-hover:bg-neon-cyan group-hover:text-black transition-all">
                      {c.avatar}
                    </div>
                    <div>
                      <p className="font-mono text-sm text-white">{c.name}</p>
                      <span className={`text-[9px] font-bold ${c.status === 'ONLINE' ? 'text-green-400' : 'text-gray-600'}`}>[{c.status}]</span>
                    </div>
                  </div>
                  <button className="text-[10px] font-bold text-gray-500 hover:text-neon-cyan">PAY_NOW</button>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
