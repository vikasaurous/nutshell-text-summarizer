import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Loader2, Clock, FileText, Zap } from 'lucide-react';

const TYPE_STYLE = {
  short:    { label: 'Short',    bg: 'bg-acid',      border: 'border-ink' },
  detailed: { label: 'Detailed', bg: 'bg-cobalt',    border: 'border-ink', text: 'text-chalk' },
  bullets:  { label: 'Bullets',  bg: 'bg-bubblegum', border: 'border-ink' },
};

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const [expanded, setExpanded] = useState({});

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    fetchHistory();
  }, [navigate]);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/summarize/history`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setHistory(data.data || data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (id) => setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-cobalt dark:text-acid" />
        <span className="neo-label text-ink/40 dark:text-cream/40">Loading history…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto p-4 bg-punch/10 border-3 border-punch font-mono text-xs text-punch">
        ⚠ {error}
      </div>
    );
  }

  return (
    <div>
      {/* Page header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 mb-2">
          <div className="w-3 h-3 bg-bubblegum border-2 border-ink rotate-45" />
          <span className="neo-label text-ink/60 dark:text-cream/60">Your Archive</span>
        </div>
        <div className="flex items-end gap-4">
          <h1 className="font-display text-4xl md:text-5xl text-ink dark:text-cream leading-none">
            SUMMARY<br />
            <span className="text-cobalt dark:text-acid">HISTORY</span>
          </h1>
          {history.length > 0 && (
            <div className="mb-1 px-3 py-1 bg-acid border-3 border-ink font-mono text-xs font-bold">
              {history.length} record{history.length !== 1 ? 's' : ''}
            </div>
          )}
        </div>
      </div>

      {history.length === 0 ? (
        <div className="bg-chalk dark:bg-dusk-card border-3 border-ink dark:border-fog shadow-neo dark:shadow-neo-d p-12 text-center">
          <div className="w-20 h-20 bg-fog dark:bg-ink border-3 border-ink dark:border-fog mx-auto mb-5 flex items-center justify-center">
            <FileText className="w-10 h-10 text-ink/20 dark:text-cream/20" />
          </div>
          <h3 className="font-display text-2xl text-ink dark:text-cream mb-2">NO HISTORY YET</h3>
          <p className="font-mono text-xs text-ink/40 dark:text-cream/40 mb-6">
            Your generated summaries will appear here.
          </p>
          <button
            onClick={() => navigate('/')}
            className="neo-btn-primary px-6 h-11 font-display text-sm uppercase tracking-widest inline-flex items-center gap-2"
          >
            <Zap className="w-4 h-4" /> Create Summary
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {history.map((item, idx) => {
            const style = TYPE_STYLE[item.type] || TYPE_STYLE.short;
            const isOpen = expanded[item._id];

            return (
              <div
                key={item._id}
                className="bg-chalk dark:bg-dusk-card border-3 border-ink dark:border-fog shadow-neo dark:shadow-neo-d
                           hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all duration-100"
              >
                {/* Card header */}
                <div className="flex items-center gap-3 p-4 border-b-3 border-ink dark:border-fog">
                  <span className="font-mono text-xs text-ink/30 dark:text-cream/30 w-6">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className={`neo-label px-2 py-1 border-2 ${style.bg} ${style.border} ${style.text || 'text-ink'}`}>
                    {style.label}
                  </span>
                  <div className="flex items-center gap-1 text-ink/40 dark:text-cream/40 ml-auto">
                    <Clock className="w-3 h-3" />
                    <span className="font-mono text-xs">{formatDate(item.createdAt)}</span>
                  </div>
                  <button
                    onClick={() => toggleExpand(item._id)}
                    className="w-7 h-7 border-2 border-ink dark:border-fog flex items-center justify-center
                               font-mono text-xs text-ink dark:text-cream
                               hover:bg-acid hover:border-ink transition-colors duration-100"
                  >
                    {isOpen ? '−' : '+'}
                  </button>
                </div>

                {/* Card body */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y-3 md:divide-y-0 md:divide-x-3 divide-ink dark:divide-fog">
                  <div className="p-5">
                    <div className="neo-label mb-3 text-ink/40 dark:text-cream/40">Original Text</div>
                    <p className={`font-sans text-sm text-ink dark:text-cream leading-relaxed
                                   ${isOpen ? '' : 'line-clamp-3'}`}>
                      {item.originalText}
                    </p>
                  </div>
                  <div className="p-5 bg-acid/5 dark:bg-acid/5">
                    <div className="neo-label mb-3 text-cobalt dark:text-acid">Summary</div>
                    <p className={`font-sans text-sm text-ink dark:text-cream leading-relaxed whitespace-pre-wrap
                                   ${isOpen ? '' : 'line-clamp-3'}`}>
                      {item.summary}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default History;
