import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Newspaper } from 'lucide-react';
import './News.css';

export default function News() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [isFabOpen, setIsFabOpen] = useState(false);

  const apiKey = import.meta.env.VITE_RAWG_API_KEY;
  const baseUrl = 'https://api.rawg.io/api';

  const fmtDate = (iso) => {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleString('en-US', { month: 'short', day: '2-digit' });
  };

  const makeSnippet = (g) => {
    const genres = (g.genres || []).map(x => x.name).slice(0, 3).join(' / ');
    return genres || 'Uncategorized';
  };

  const dateStr = (d) => d.toISOString().slice(0, 10);

  useEffect(() => {
    const load = async () => {
      try {
        if (!apiKey) {
          setError('Set VITE_RAWG_API_KEY');
          setItems([]);
          return;
        }
        const now = new Date();
        const past = new Date(now);
        past.setDate(past.getDate() - 30);
        
        const qsTrending = `key=${apiKey}&dates=${dateStr(past)},${dateStr(now)}&ordering=-added&page_size=8`;
        const resTrend = await fetch(`${baseUrl}/games?${qsTrending}`);
        const dataTrend = await resTrend.json();

        const toItem = (g, category) => ({
          date: fmtDate(g.released),
          category,
          title: g.name,
          snippet: makeSnippet(g),
          id: g.id,
          image: g.background_image,
        });
        setItems((dataTrend.results || []).map(g => toItem(g, 'Trending')));
      } catch {
        setError('Failed to load news');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [apiKey]);

  const openDetail = async (item) => {
    setSelected(item);
    setDetail(null);
    if (!apiKey) return;
    try {
      setDetailLoading(true);
      const res = await fetch(`${baseUrl}/games/${item.id}?key=${apiKey}`);
      const data = await res.json();
      setDetail(data);
    } catch {
      setDetail(null);
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <>
      <motion.div 
        className="news-fab"
        onClick={() => setIsFabOpen(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <Newspaper size={24} />
      </motion.div>

      <AnimatePresence>
        {isFabOpen && (
          <motion.div 
            className="news-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsFabOpen(false)}
          >
            <motion.div 
              className="news-main-modal"
              initial={{ y: 50, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 50, scale: 0.95 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="news-modal-header">
                <h2 className="text-xl font-heading text-neon-cyan">LIVE_INTEL.LOG</h2>
                <button className="news-close-btn" onClick={() => setIsFabOpen(false)}>CLOSE</button>
              </div>

              <div className="news-modal-body">
                <div className="news-list-side">
                  {loading && <div className="p-4 font-mono text-xs opacity-50">INITIALIZING FEED...</div>}
                  {error && <div className="p-4 font-mono text-xs text-neon-red">{error}</div>}
                  {items.map((item) => (
                    <div 
                      key={item.id} 
                      className={`news-list-item ${selected?.id === item.id ? 'active' : ''}`}
                      onClick={() => openDetail(item)}
                    >
                      <span className="news-list-date">{item.date}</span>
                      <span className="news-list-title">{item.title}</span>
                    </div>
                  ))}
                </div>

                <div className="news-detail-side">
                  {selected ? (
                    <div className="news-detail-content">
                      <div className="news-detail-img" style={{ backgroundImage: `url(${selected.image})` }} />
                      <h3 className="news-detail-title mt-4">{selected.title}</h3>
                      <div className="news-detail-meta mt-2 mb-4">
                        <span className="chip">{selected.category}</span>
                        {detail?.metacritic && <span className="chip">METACRITIC: {detail.metacritic}</span>}
                      </div>
                      
                      {detailLoading ? (
                        <div className="hud-text text-xs opacity-50">DECRYPTING ARTICLE...</div>
                      ) : (
                        <div className="news-detail-text font-mono text-sm leading-relaxed text-gray-400">
                          {detail?.description_raw || 'Mission details classified or unavailable.'}
                        </div>
                      )}
                      
                      {detail?.website && (
                        <a href={detail.website} target="_blank" rel="noreferrer" className="sys-btn secondary mt-6 w-full text-center block">
                          ACCESS_INTEL_SITE
                        </a>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full opacity-30 font-mono text-sm">
                      SELECT DATA ENTRY TO VIEW LOGS
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
