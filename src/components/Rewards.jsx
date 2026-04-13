import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { Trophy, Zap, Target, BarChart3, Star } from 'lucide-react';
import './Rewards.css';

export default function Rewards() {
  const { xp, level, claimDailyBoost, lastBoost, quests } = useAppContext();

  const handleClaimBoost = () => {
    if (claimDailyBoost()) {
      alert('You have claimed your daily 50 XP boost!');
    } else {
      alert('Already claimed.');
    }
  };

  const currentLevelXp = xp % 1000;
  const progress = (currentLevelXp / 1000) * 100;

  return (
    <section className="rewards-section">
      <div className="container">
        <motion.h2 
          className="section-title text-neon-cyan glitch mb-8" 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          XP_ECOSYSTEM_MONITOR
        </motion.h2>

        <div className="rewards-grid">
          {/* Main Progression */}
          <motion.div 
            className="reward-card level-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="level-header">
              <div>
                <h3 className="card-label m-0">CITIZEN_RANK</h3>
                <p className="font-mono text-[10px] text-gray-500 mt-1">DATA_SYNC: STABLE</p>
              </div>
              <span className="lvl-badge-large">V.{level}</span>
            </div>
            
            <div className="progress-container mt-8">
              <div className="flex justify-between font-mono text-xs mb-3 text-gray-400">
                <span className="text-neon-cyan">{xp.toLocaleString()} TOTAL_XP</span>
                <span>{1000 - currentLevelXp} XP_TO_NEXT_NODE</span>
              </div>
              <div className="progress-bar-bg">
                <motion.div 
                  className="progress-bar-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between mt-4">
                 {[1,2,3,4,5].map(i => (
                   <div key={i} className={`milestone-dot ${level > i ? 'active' : ''}`} title={`Rank ${i}`} />
                 ))}
              </div>
            </div>
          </motion.div>

          {/* Daily Objective */}
          <motion.div 
            className="reward-card boost-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded bg-neon-red/10 border border-neon-red/30 flex items-center justify-center text-neon-red">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="card-label m-0">DAILY_SYNC_BOOST</h3>
                <p className="font-mono text-[10px] text-gray-500 uppercase">Available every 18 cycles</p>
              </div>
            </div>
            
            <div className="boost-preview p-4 bg-black/40 border border-white/5 rounded mb-6">
              <div className="flex justify-between items-center">
                <span className="font-heading text-lg text-white">+50 XP</span>
                <span className="font-mono text-[10px] text-neon-cyan">[READY]</span>
              </div>
            </div>

            <button 
              className={`sys-btn w-full ${lastBoost === new Date().toDateString() ? 'disabled' : ''}`} 
              onClick={handleClaimBoost}
            >
              {lastBoost === new Date().toDateString() ? 'NODE_SYNCED' : 'INITIALIZE_SYNC'}
            </button>
          </motion.div>

          {/* Quest Board */}
          <motion.div 
            className="reward-card quest-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="card-label m-0">ACTIVE_MISSIONS</h3>
              <Target size={16} className="text-neon-cyan" />
            </div>
            
            <div className="quest-list flex flex-col gap-4">
              {quests.map((q, i) => (
                <div key={q.id} className="quest-item p-3 border border-white/5 bg-white/5 relative group overflow-hidden">
                  <div className="flex justify-between mb-2">
                    <span className="font-mono text-[11px] text-white group-hover:text-neon-cyan transition-colors">{q.title}</span>
                    <span className="font-mono text-[10px] text-neon-red">{q.reward} {q.type}</span>
                  </div>
                  <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-neon-cyan shadow-[0_0_5px_var(--color-primary)]" style={{ width: `${(q.progress/q.target)*100}%` }} />
                  </div>
                  <p className="text-[9px] font-mono text-gray-500 mt-2 uppercase">{q.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Leaderboard */}
          <motion.div 
            className="reward-card leaderboard-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="card-label m-0">GLOBAL_RANK_DEC</h3>
              <BarChart3 size={16} className="text-neon-cyan" />
            </div>

            <div className="leader-list flex flex-col gap-3">
              {[
                { name: 'X_Ghost', xp: '1.2M', rank: 1 },
                { name: 'Neon_Rider', xp: '890K', rank: 2 },
                { name: 'PLAYER_ONE', xp: `${xp.toLocaleString()}`, rank: 367, self: true },
                { name: 'Cipher_K', xp: '740K', rank: 3 }
              ].sort((a,b) => a.rank - b.rank).map((u, i) => (
                <div key={i} className={`leader-row flex justify-between items-center p-2 ${u.self ? 'bg-neon-cyan/10 border-l-2 border-neon-cyan' : ''}`}>
                  <div className="flex gap-3 items-center">
                    <span className="font-mono text-[10px] text-gray-500">#{u.rank}</span>
                    <span className={`font-mono text-xs ${u.self ? 'text-neon-cyan' : 'text-white'}`}>{u.name}</span>
                  </div>
                  <span className="font-mono text-[10px] text-gray-400">{u.xp}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
