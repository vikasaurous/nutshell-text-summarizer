import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Loader2 } from 'lucide-react';

const Login = () => {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('userInfo')) navigate('/');
  }, [navigate]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        { email, password },
        { headers: { 'Content-Type': 'application/json' } }
      );
      localStorage.setItem('userInfo', JSON.stringify(data));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-160px)]">
      <div className="w-full max-w-md">

        {/* Decorative header strip */}
        <div className="bg-ink dark:bg-fog px-6 py-4 border-3 border-ink dark:border-fog -mb-px">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-acid border-2 border-fog dark:border-ink flex items-center justify-center font-display text-ink text-sm">
              →
            </div>
            <span className="font-display text-fog dark:text-ink text-xl">SIGN IN</span>
            <div className="ml-auto flex gap-1">
              {['bg-punch', 'bg-acid', 'bg-cobalt'].map((c, i) => (
                <div key={i} className={`w-3 h-3 ${c} border border-fog/50`} />
              ))}
            </div>
          </div>
        </div>

        {/* Card */}
        <div className="bg-chalk dark:bg-dusk-card border-3 border-ink dark:border-fog shadow-neo dark:shadow-neo-d p-8">

          {error && (
            <div className="mb-6 p-3 bg-punch/10 border-3 border-punch font-mono text-xs text-punch">
              ⚠ {error}
            </div>
          )}

          <form onSubmit={submitHandler} className="flex flex-col gap-5">

            <div>
              <label className="neo-label block mb-2 text-ink/60 dark:text-cream/60">
                Email Address
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 neo-input text-ink dark:text-cream
                           placeholder-ink/30 dark:placeholder-cream/30 text-sm"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="neo-label block mb-2 text-ink/60 dark:text-cream/60">
                Password
              </label>
              <input
                type="password"
                className="w-full px-4 py-3 neo-input text-ink dark:text-cream
                           placeholder-ink/30 dark:placeholder-cream/30 text-sm"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="neo-btn-primary w-full h-12 flex items-center justify-center gap-2
                         font-display text-sm uppercase tracking-widest mt-2"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : '→ Sign In'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t-3 border-ink/10 dark:border-fog/10 text-center">
            <span className="font-mono text-xs text-ink/50 dark:text-cream/50">New here? </span>
            <Link
              to="/register"
              className="font-mono text-xs text-cobalt dark:text-acid font-bold underline underline-offset-2 hover:opacity-70"
            >
              Create an account →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
