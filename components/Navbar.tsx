import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 md:px-10 ${
        scrolled ? 'py-3' : 'py-6'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <motion.div 
            whileHover={{ rotate: 180, borderRadius: "50%" }}
            className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white text-[10px] font-black"
          >
            β
          </motion.div>
          <span className="text-lg font-black tracking-tighter text-slate-900 group-hover:text-indigo-600 transition-colors">betalabz</span>
        </Link>

        <div className={`hidden lg:flex items-center gap-1 p-1 rounded-full border transition-all duration-500 ${
          scrolled 
          ? 'bg-white/95 backdrop-blur-2xl border-slate-200/50 shadow-xl' 
          : 'bg-white/30 backdrop-blur-xl border-white/60'
        }`}>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-5 py-2 text-[10px] font-bold uppercase tracking-widest transition-all ${
                  isActive ? 'text-slate-900' : 'text-slate-400 hover:text-slate-900'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white rounded-full shadow-sm"
                    transition={{ type: "spring", bounce: 0, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            );
          })}
        </div>

        <Link to="/contact">
          <motion.button
            whileHover={{ y: -1, scale: 1.05 }}
            className="px-6 py-4 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-lg hover:shadow-slate-900/20 transition-all leading-none"
          >
            Connect
          </motion.button>
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;