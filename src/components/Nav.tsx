import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, ShieldCheck, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SECTIONS = [
  { l: 'Herencia', h: 'heritage' },
  { l: 'Proceso', h: 'process' },
  { l: 'Colección', h: 'collection' },
  { l: 'Visite', h: 'visit' },
];

const Nav: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile, isAdmin, signOut, loading } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const onHome = location.pathname === '/';

  const goSection = (e: React.MouseEvent, hash: string) => {
    e.preventDefault();
    if (onHome) {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${hash}`);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <motion.nav
      id="site-nav"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-obsidian/85 backdrop-blur-md py-3' : 'py-6'
      }`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {!scrolled && (
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/70 via-black/30 to-transparent pointer-events-none" />
      )}
      <div className="max-w-[2400px] mx-auto relative">
        <div className="grid grid-cols-12">
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 flex items-center justify-between gap-6">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-2 h-2 rounded-full bg-ember" style={{ boxShadow: '0 0 8px rgba(232,137,58,0.7)' }} />
              <span className="font-display text-xl md:text-2xl font-extralight text-bone tracking-[0.18em] [text-shadow:0_2px_8px_rgba(0,0,0,0.6)]">
                TIERRA NEGRA
              </span>
            </Link>

            <ul className="hidden md:flex items-center gap-10">
              {SECTIONS.map((it) => (
                <li key={it.h}>
                  <a
                    href={`/#${it.h}`}
                    onClick={(e) => goSection(e, it.h)}
                    className="text-lg uppercase tracking-[0.22em] font-extralight text-bone/80 hover:text-copper transition-colors [text-shadow:0_2px_8px_rgba(0,0,0,0.6)]"
                  >
                    {it.l}
                  </a>
                </li>
              ))}
            </ul>

            <div className="hidden md:flex items-center gap-5">
              {loading ? null : user ? (
                <div className="relative">
                  <button
                    onClick={() => setMenuOpen((o) => !o)}
                    className="inline-flex items-center gap-2 text-lg uppercase tracking-[0.2em] font-extralight text-bone hover:text-copper transition-colors [text-shadow:0_2px_8px_rgba(0,0,0,0.6)]"
                  >
                    <UserIcon className="w-4 h-4" />
                    <span className="max-w-[160px] truncate">
                      {profile?.full_name || profile?.email || 'Account'}
                    </span>
                  </button>
                  {menuOpen && (
                    <div className="absolute right-0 mt-3 min-w-[240px] bg-obsidian border border-bone/15 shadow-2xl">
                      {isAdmin && (
                        <Link
                          to="/admin"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-3 px-5 py-4 text-lg font-extralight text-bone hover:bg-surface hover:text-copper transition-colors border-b border-bone/10"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          Back office
                        </Link>
                      )}
                      <button
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-3 px-5 py-4 text-lg font-extralight text-bone hover:bg-surface hover:text-ember transition-colors text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-lg uppercase tracking-[0.2em] text-bone font-extralight border border-bone/30 hover:border-copper hover:text-copper px-5 py-2 transition-colors [text-shadow:0_2px_8px_rgba(0,0,0,0.6)]"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%)' }}
                >
                  Iniciar Sesión
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Nav;
