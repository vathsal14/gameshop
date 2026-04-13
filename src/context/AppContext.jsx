import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [walletBalance, setWalletBalance] = useState(1500); // INR
  const [xp, setXp] = useState(120);
  const [transactions, setTransactions] = useState([]);
  const [vaultItems, setVaultItems] = useState([]);
  const [virtualCards, setVirtualCards] = useState([
    { id: 1, number: '4111 2222 3333 4444', cvv: '123', expiry: '12/28', active: true }
  ]);
  const [squadSize, setSquadSize] = useState(4);
  const [lastBoost, setLastBoost] = useState(null);
  
  // New Enhanced State
  const [quests, setQuests] = useState([
    { id: 'q1', title: 'IRON_WILL', desc: 'Top up wallet 3 times', progress: 1, target: 3, reward: 500, type: 'XP' },
    { id: 'q2', title: 'SQUAD_GOALS', desc: 'Add 5 friends to squad', progress: 4, target: 5, reward: 200, type: 'XP' },
    { id: 'q3', title: 'NEXUS_VISITOR', desc: 'Redeem any item from shop', progress: 0, target: 1, reward: 1000, type: 'XP' }
  ]);

  const [badges, setBadges] = useState([
    { id: 'b1', name: 'EARLY_ADOPTER', earned: true, icon: '🚀' },
    { id: 'b2', name: 'HIGH_ROLLER', earned: false, icon: '💎' },
    { id: 'b3', name: 'SQUAD_LEADER', earned: true, icon: '👑' },
    { id: 'b4', name: 'STREAK_MASTER', earned: false, icon: '🔥' }
  ]);

  const [spendingStats, setSpendingStats] = useState([
    { day: 'Mon', amount: 120 },
    { day: 'Tue', amount: 450 },
    { day: 'Wed', amount: 0 },
    { day: 'Thu', amount: 890 },
    { day: 'Fri', amount: 200 },
    { day: 'Sat', amount: 1500 },
    { day: 'Sun', amount: 300 }
  ]);

  const [squad, setSquad] = useState([
    { id: 'u1', name: 'Cypher_X', status: 'online', level: 42 },
    { id: 'u2', name: 'Neon_Pulse', status: 'offline', level: 12 },
    { id: 'u3', name: 'Viper_Main', status: 'online', level: 89 }
  ]);

  const level = Math.floor(xp / 1000) + 1;

  const addTransaction = (type, amount, desc) => {
    const newTx = { id: Date.now(), type, amount, desc, date: new Date().toISOString() };
    setTransactions(prev => [newTx, ...prev]);

    // Update stats for graphs
    const dayName = new Date().toLocaleDateString('en-US', { weekday: 'short' });
    setSpendingStats(prev => prev.map(s => s.day === dayName ? { ...s, amount: s.amount + amount } : s));
  };

  const addXp = (amount) => {
    // 5% bonus for playing/paying with squad
    const bonus = squadSize > 0 ? amount * 0.05 : 0;
    const totalAmount = amount + bonus;
    
    setXp(prev => {
      const newXp = prev + totalAmount;
      return newXp;
    });

    // Dispatch global event for floating badge or level up logic
    window.dispatchEvent(new CustomEvent('add-xp', { detail: { amount: totalAmount } }));
  };

  const addFunds = (amount) => {
    setWalletBalance(prev => prev + amount);
    addTransaction('credit', amount, 'Added Funds via UPI');
    // Transaction-based XP: 1 XP for every Rs 10
    const xpEarned = Math.floor(amount / 10);
    if (xpEarned > 0) {
      addXp(xpEarned);
    }
  };

  const spendFunds = (amount, desc) => {
    if (walletBalance >= amount) {
      setWalletBalance(prev => prev - amount);
      addTransaction('debit', amount, desc);
      const xpEarned = Math.floor(amount / 10);
      if (xpEarned > 0) {
        addXp(xpEarned);
      }
      return true;
    }
    return false;
  };

  const redeemXp = (xpCost, itemDesc, code) => {
    if (xp >= xpCost) {
      setXp(prev => prev - xpCost);
      setVaultItems(prev => [{ id: Date.now(), title: itemDesc, code, date: new Date().toISOString() }, ...prev]);
      return true;
    }
    return false;
  };

  const claimDailyBoost = () => {
    const today = new Date().toDateString();
    if (lastBoost !== today) {
      setLastBoost(today);
      addXp(50);
      return true;
    }
    return false;
  };

  return (
    <AppContext.Provider value={{
      walletBalance, xp, level, transactions, vaultItems, virtualCards, squadSize, lastBoost,
      quests, badges, spendingStats, squad,
      addFunds, spendFunds, redeemXp, claimDailyBoost, addXp
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
