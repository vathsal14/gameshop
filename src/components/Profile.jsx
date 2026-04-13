import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { Medal, Activity, Users, Settings, Plus, Copy, Check } from 'lucide-react';
import './Profile.css';

export default function Profile() {
  const { level, xp, squad, badges, transactions } = useAppContext();
  
  const [gameIds, setGameIds] = useState([
    { platform: 'STEAM', id: 'STEAM_0:1:12345678' },
    { platform: 'RIOT GAMES', id: 'AQUBEXP#NA1' },
    { platform: 'PLAYSTATION', id: 'GhostProtocol_99' },
  ]);

  const [copiedId, setCopiedId] = useState(null);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(text);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const gamingDNA = [
    { label: 'STRATEGY', value: 85 },
    { label: 'FPS_SKILL', value: 92 },
    { label: 'SYSTEM_SYNC', value: 45 },
    { label: 'SOCIAL_EXP', value: 78 }
  ];

  return (
    <section className="profile-section">
      <div className="container">
        <header className="flex justify-between items-end mb-10">
           <motion.h2 
            className="section-title text-neon-cyan glitch m-0" 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            USER_IDENTITY_CORE
          </motion.h2>
          <div className="flex gap-4">
             <button className="sys-btn secondary p-2"><Settings size={16} /></button>
          </div>
        </header>

        <div className="profile-layout">
          {/* Column 1: Identity & DNA */}
          <div className="profile-col space-y-6">
            <motion.div 
              className="profile-card stats-card text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="avatar-wrapper flex justify-center mb-6">
                <div className="avatar-large relative">
                  <div className="avatar-ring animate-spin-slow" />
                  <span className="lvl-badge-profile">V.{level}</span>
                </div>
              </div>
              <h3 className="font-heading text-2xl text-white mb-1">PLAYER_ONE</h3>
              <p className="font-mono text-xs text-neon-cyan uppercase tracking-widest opacity-60">Elite Operator / Squad Leader</p>
              
              <div className="mt-8 grid grid-cols-2 gap-px bg-white/5 border border-white/5">
                <div className="p-4 bg-black/40">
                  <span className="block font-mono text-[9px] text-gray-500 mb-1">TOTAL_XP</span>
                  <span className="font-heading text-lg text-white">{xp.toLocaleString()}</span>
                </div>
                <div className="p-4 bg-black/40">
                  <span className="block font-mono text-[9px] text-gray-500 mb-1">SQUAD_RANK</span>
                  <span className="font-heading text-lg text-neon-red">#04</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="profile-card dna-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="card-label m-0">GAMING_DNA_ANALYSIS</h3>
                <Activity size={14} className="text-neon-cyan opacity-40" />
              </div>
              <div className="dna-bars space-y-4">
                {gamingDNA.map(d => (
                  <div key={d.label}>
                    <div className="flex justify-between font-mono text-[9px] text-gray-400 mb-1 uppercase">
                      <span>{d.label}</span>
                      <span>{d.value}%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-neon-cyan" 
                        initial={{ width: 0 }}
                        animate={{ width: `${d.value}%` }} 
                        transition={{ delay: 0.5, duration: 1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Column 2: Saved IDs & Records */}
          <div className="profile-col space-y-6">
            <motion.div 
              className="profile-card trophies-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="card-label m-0">TROPHY_CASE</h3>
                <Medal size={14} className="text-neon-cyan" />
              </div>
              <div className="badge-grid grid grid-cols-4 gap-4">
                {badges.map(b => (
                  <div key={b.id} className={`badge-slot flex items-center justify-center aspect-square border ${b.earned ? 'bg-neon-cyan/5 border-neon-cyan/20' : 'bg-transparent border-white/5 opacity-20'}`}>
                    <span className="text-2xl" title={b.name}>{b.icon}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="profile-card ids-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="card-label m-0">LINKED_NODES</h3>
                <Plus size={14} className="text-neon-cyan cursor-pointer hover:rotate-90 transition-transform" />
              </div>
              <div className="id-list flex flex-col gap-3">
                {gameIds.map((item, idx) => (
                  <div key={idx} className="id-item group flex justify-between items-center p-3 bg-white/5 border border-white/5">
                    <div>
                      <span className="block font-mono text-[9px] text-neon-cyan/60 uppercase">{item.platform}</span>
                      <span className="font-mono text-sm text-white">{item.id}</span>
                    </div>
                    <button onClick={() => copyToClipboard(item.id)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                      {copiedId === item.id ? <Check size={14} className="text-green-400" /> : <Copy size={14} className="text-gray-500" />}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Column 3: Squad & Activity */}
          <div className="profile-col space-y-6">
            <motion.div 
              className="profile-card squad-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="card-label m-0">ACTIVE_SQUAD</h3>
                <Users size={14} className="text-neon-cyan" />
              </div>
              <div className="squad-list flex flex-col gap-4">
                {squad.map(u => (
                  <div key={u.id} className="squad-member flex items-center gap-4">
                    <div className={`w-1 h-8 ${u.status === 'online' ? 'bg-green-500 shadow-[0_0_5px_green]' : 'bg-gray-800'}`} />
                    <div className="flex-1">
                      <p className="font-mono text-sm text-white m-0 uppercase leading-none">{u.name}</p>
                      <span className="text-[10px] text-gray-500 font-mono">LEVEL_{u.level}</span>
                    </div>
                    <div className="text-[8px] font-bold text-gray-600 px-2 py-1 border border-white/5 uppercase">{u.status}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="profile-card activity-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
               <div className="flex justify-between items-center mb-4">
                <h3 className="card-label m-0">SYSTEM_LOGS</h3>
              </div>
              <div className="activity-list space-y-3">
                {transactions.slice(0, 4).map(tx => (
                  <div key={tx.id} className="flex gap-4 border-l border-white/10 pl-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-mono text-[10px] text-white truncate uppercase m-0">{tx.desc}</p>
                      <span className="text-[8px] text-gray-600 font-mono uppercase">{new Date(tx.date).toLocaleTimeString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
