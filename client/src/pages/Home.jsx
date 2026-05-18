import React, { useState } from 'react';
import axios from 'axios';
import { Copy, Download, FileText, Loader2, Volume2, VolumeX, Zap, CheckCheck } from 'lucide-react';


const TYPE_OPTIONS = [
  { value: 'short',    label: 'Short & Snappy',  badge: 'S', color: 'bg-acid' },
  { value: 'detailed', label: 'Full Breakdown',   badge: 'D', color: 'bg-cobalt text-chalk' },
  { value: 'bullets',  label: 'Bullet Points',    badge: 'B', color: 'bg-bubblegum' },
];

const Home = () => {
  const [text, setText]         = useState('');
  const [type, setType]         = useState('short');
  const [summary, setSummary]   = useState('');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);
  const [copied, setCopied]     = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const user = JSON.parse(localStorage.getItem('userInfo'));

  const handleSummarize = async (e) => {
    e.preventDefault();
    if (!text.trim()) { setError('Please enter some text to summarize.'); return; }
    if (!user)        { setError('Please login to use the summarizer.'); return; }
    try {
      setLoading(true);
      setError(null);
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/summarize`,
        { text, type },
        { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` } }
      );
      setSummary(data.summary);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'An error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const el = document.createElement('a');
    el.href = URL.createObjectURL(new Blob([summary], { type: 'text/plain' }));
    el.download = 'summary.txt';
    document.body.appendChild(el);
    el.click();
    document.body.removeChild(el);
  };

  // Toggle TTS: if already speaking stop it, otherwise start it
  const handleTextToSpeech = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    if (!summary) return;
    const utterance = new SpeechSynthesisUtterance(summary);
    utterance.onend   = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const selectedType = TYPE_OPTIONS.find(t => t.value === type);

  return (
    <div>
      {/* Page header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 mb-2">
          <div className="w-3 h-3 bg-acid border-2 border-ink rotate-45" />
          <span className="neo-label text-ink/60 dark:text-cream/60">AI-Powered</span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl text-ink dark:text-cream leading-none">
          SUMMARIZE<br />
          <span className="text-cobalt dark:text-acid">ANY TEXT</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* ── INPUT PANEL ── */}
        <div className="bg-chalk dark:bg-dusk-card border-3 border-ink dark:border-fog shadow-neo dark:shadow-neo-d p-6 flex flex-col gap-5">

          <div className="flex items-center gap-3 border-b-3 border-ink dark:border-fog pb-4">
            <FileText className="w-5 h-5 text-ink dark:text-cream" />
            <span className="font-display text-lg text-ink dark:text-cream">YOUR TEXT</span>
            <div className="ml-auto font-mono text-xs text-ink/40 dark:text-cream/40">
              {text.length} / 50,000
            </div>
          </div>

          {error && (
            <div className="bg-punch/10 border-3 border-punch p-3 font-mono text-xs text-punch">
              ⚠ {error}
            </div>
          )}

          <textarea
            className="w-full h-52 p-4 font-sans text-sm resize-none
                       bg-fog/40 dark:bg-ink/40 border-3 border-ink dark:border-fog
                       text-ink dark:text-cream placeholder-ink/30 dark:placeholder-cream/30
                       focus:outline-none focus:border-cobalt dark:focus:border-acid
                       transition-colors duration-100"
            placeholder="Paste your article, essay, or any block of text here…"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          {/* Summary type selector */}
          <div>
            <label className="neo-label block mb-2 text-ink/60 dark:text-cream/60">
              Summary Style
            </label>
            <div className="flex gap-2 flex-wrap">
              {TYPE_OPTIONS.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setType(opt.value)}
                  className={`flex items-center gap-2 px-3 py-2 border-3 border-ink dark:border-fog
                              font-mono text-xs uppercase tracking-wider transition-all duration-100
                              ${type === opt.value
                                ? `${opt.color} shadow-neo-sm dark:shadow-neo-d-sm font-bold`
                                : 'bg-fog/40 dark:bg-ink/40 text-ink/60 dark:text-cream/60 hover:bg-fog dark:hover:bg-ink'
                              }`}
                >
                  <span className={`w-5 h-5 flex items-center justify-center font-display text-xs border border-ink/30
                                    ${type === opt.value ? 'bg-ink/10' : ''}`}>
                    {opt.badge}
                  </span>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSummarize}
            disabled={loading}
            className="neo-btn-primary w-full h-12 flex items-center justify-center gap-2
                       text-ink font-display text-sm uppercase tracking-widest"
          >
            {loading
              ? <><Loader2 className="w-4 h-4 animate-spin" /> Generating…</>
              : <><Zap className="w-4 h-4" /> Summarize Text</>
            }
          </button>
        </div>

        {/* ── OUTPUT PANEL ── */}
        <div className="bg-chalk dark:bg-dusk-card border-3 border-ink dark:border-fog shadow-neo dark:shadow-neo-d p-6 flex flex-col gap-5">

          <div className="flex items-center gap-3 border-b-3 border-ink dark:border-fog pb-4">
            <Zap className="w-5 h-5 text-cobalt dark:text-acid" />
            <span className="font-display text-lg text-ink dark:text-cream">RESULT</span>

            {summary && (
              <div className="ml-auto flex gap-2">
                {/* TTS toggle — switches between play and stop */}
                <button
                  onClick={handleTextToSpeech}
                  className={`w-8 h-8 flex items-center justify-center border-3 transition-colors duration-100
                              ${isSpeaking
                                ? 'bg-punch border-punch text-chalk hover:bg-punch/80'
                                : 'border-ink dark:border-fog text-ink dark:text-cream hover:bg-cobalt hover:text-chalk hover:border-cobalt'
                              }`}
                  title={isSpeaking ? 'Stop reading' : 'Read aloud'}
                >
                  {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <button
                  onClick={handleCopy}
                  className={`w-8 h-8 flex items-center justify-center border-3 border-ink dark:border-fog
                              transition-colors duration-100
                              ${copied
                                ? 'bg-acid border-acid text-ink'
                                : 'text-ink dark:text-cream hover:bg-acid hover:border-acid'
                              }`}
                  title="Copy"
                >
                  {copied ? <CheckCheck className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>

                <button
                  onClick={handleDownload}
                  className="w-8 h-8 flex items-center justify-center border-3 border-ink dark:border-fog
                             text-ink dark:text-cream hover:bg-bubblegum hover:border-bubblegum
                             transition-colors duration-100"
                  title="Download"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {summary && (
            <div className="flex items-center gap-2">
              <span className={`neo-label px-2 py-1 border-2 border-ink dark:border-fog
                                ${selectedType?.color || 'bg-fog'}`}>
                {selectedType?.label}
              </span>
              <span className="neo-label text-ink/40 dark:text-cream/40">summary</span>
              {isSpeaking && (
                <span className="ml-auto neo-label text-punch animate-pulse">● reading…</span>
              )}
            </div>
          )}

          <div className={`flex-1 min-h-52 p-5 border-3
                           ${summary
                             ? 'bg-acid/10 dark:bg-acid/5 border-ink dark:border-fog'
                             : 'bg-fog/30 dark:bg-ink/30 border-dashed border-ink/30 dark:border-fog/30 flex items-center justify-center'
                           }`}>
            {loading ? (
              <div className="flex flex-col items-center gap-4 text-cobalt dark:text-acid w-full">
                <Loader2 className="w-10 h-10 animate-spin" />
                <span className="neo-label tracking-widest">Generating magic…</span>
              </div>
            ) : summary ? (
              <div className="font-sans text-sm text-ink dark:text-cream leading-relaxed whitespace-pre-wrap">
                {summary}
              </div>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 bg-fog dark:bg-ink border-3 border-ink/20 dark:border-fog/20
                                flex items-center justify-center mx-auto mb-3">
                  <Zap className="w-8 h-8 text-ink/20 dark:text-cream/20" />
                </div>
                <p className="neo-label text-ink/30 dark:text-cream/30">
                  Your summary appears here
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {!user && (
        <div className="mt-6 p-4 bg-cobalt border-3 border-ink shadow-neo-sm flex items-center gap-3">
          <span className="font-mono text-xs text-chalk/80">
            ⚡ You need to be logged in to generate summaries.
          </span>
          <a href="/login" className="ml-auto font-mono text-xs text-acid underline underline-offset-2">
            Login →
          </a>
        </div>
      )}
    </div>
  );
};

export default Home;
