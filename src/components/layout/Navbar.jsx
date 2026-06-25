import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

const navLinks = [
  { key: 'home', path: '/' },
  { key: 'about', path: '/about' },
  { key: 'portfolio', path: '/portfolio' },
  { key: 'services', path: '/services' },
  { key: 'contact', path: '/contact' },
];

export default function Navbar() {
  const { t } = useTranslation();
  const { currentLang, toggleLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    document.body.style.overflow = '';
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const isActive = useCallback((path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  }, [location.pathname]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') setIsOpen(false);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, handleKeyDown]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-bg/90 backdrop-blur-xl border-b border-line'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav
        className="container flex items-center justify-between h-[72px] md:h-[80px]"
        aria-label="Navegación principal"
      >
        <Link to="/" className="relative z-10" aria-label="Ir al inicio">
          <span className="font-display text-xl md:text-2xl text-text tracking-wide">
            Milagros Ayul
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1" role="menubar">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              to={link.path}
              role="menuitem"
              aria-current={isActive(link.path) ? 'page' : undefined}
              className={`px-4 py-2 text-sm tracking-wide rounded-lg transition-all duration-300 ${
                isActive(link.path)
                  ? 'text-accent bg-accent/10'
                  : 'text-dim hover:text-text hover:bg-white/5'
              }`}
            >
              {t(`nav.${link.key}`)}
            </Link>
          ))}
          <div className="w-px h-5 bg-line mx-2" role="separator" />
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-2 text-sm text-dim hover:text-text hover:bg-white/5 rounded-lg transition-all duration-300"
            aria-label={`Cambiar idioma: actualmente ${currentLang === 'es' ? 'español' : 'inglés'}`}
          >
            <Globe className="w-4 h-4" aria-hidden="true" />
            <span className="font-medium tracking-wide">{currentLang.toUpperCase()}</span>
          </button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-50 md:hidden text-text p-2 rounded-lg hover:bg-white/5 transition-colors"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(24px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden bg-bg/98"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
          >
            <div className="flex flex-col items-center justify-center h-full gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  to={link.path}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                  className={`text-2xl tracking-wide px-8 py-3 rounded-xl transition-all duration-300 ${
                    isActive(link.path)
                      ? 'text-accent bg-accent/10'
                      : 'text-text hover:text-accent hover:bg-white/5'
                  }`}
                >
                  {t(`nav.${link.key}`)}
                </Link>
              ))}
              <div className="w-16 h-px bg-line my-6" />
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-3 text-dim hover:text-text transition-colors duration-300 px-8 py-3"
                aria-label={`Cambiar idioma a ${currentLang === 'es' ? 'inglés' : 'español'}`}
              >
                <Globe className="w-5 h-5" aria-hidden="true" />
                <span className="tracking-wide font-medium">
                  {currentLang === 'es' ? 'ENGLISH' : 'ESPAÑOL'}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
