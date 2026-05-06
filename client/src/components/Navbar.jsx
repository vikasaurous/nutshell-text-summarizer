import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Moon, Sun, LogOut, History } from 'lucide-react';

const Navbar = ({ theme, toggleTheme }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('userInfo'));

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  return (
    <nav className="bg-ink dark:bg-chalk border-b-3 border-ink dark:border-fog">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex justify-between items-center h-16">

          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-acid px-3 py-1 border-3 border-fog dark:border-ink
                            font-display text-ink text-xl tracking-tight
                            group-hover:translate-x-[2px] group-hover:translate-y-[2px]
                            transition-transform duration-100">
              NUTSHELL
            </div>
            <span className="hidden sm:block font-mono text-xs text-fog/60 dark:text-ink/50 uppercase tracking-widest">
              AI Summarizer
            </span>
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-3">

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center
                         border-3 border-fog dark:border-ink
                         bg-transparent hover:bg-fog/10 dark:hover:bg-ink/10
                         transition-colors duration-100"
              title="Toggle theme"
            >
              {theme === 'dark'
                ? <Sun className="w-4 h-4 text-acid" />
                : <Moon className="w-4 h-4 text-fog" />
              }
            </button>

            {user ? (
              <>
                <Link
                  to="/history"
                  className="flex items-center gap-2 px-4 py-2 border-3 border-fog dark:border-ink
                             font-mono text-xs text-fog dark:text-ink uppercase tracking-wider
                             hover:bg-fog/10 dark:hover:bg-ink/10 transition-colors duration-100"
                >
                  <History className="w-4 h-4" />
                  History
                </Link>

                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-acid border-3 border-fog dark:border-ink
                                  flex items-center justify-center
                                  font-display text-ink text-sm">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <button
                    onClick={logoutHandler}
                    className="w-9 h-9 flex items-center justify-center border-3 border-fog dark:border-ink
                               text-fog dark:text-ink hover:bg-punch/20 hover:border-punch hover:text-punch
                               transition-colors duration-100"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 border-3 border-fog dark:border-ink
                             font-mono text-xs text-fog dark:text-ink uppercase tracking-wider
                             hover:bg-fog/10 dark:hover:bg-ink/10 transition-colors duration-100"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-acid border-3 border-fog dark:border-ink
                             font-mono text-xs text-ink uppercase tracking-wider font-bold
                             hover:bg-acid/80 transition-colors duration-100"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
