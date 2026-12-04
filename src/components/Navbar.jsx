import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { EASE_DRAMATIC, SPRING_SNAPPY } from '../motion/motionTokens';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Our Products' },
  { to: '/journey', label: 'Our Journey' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const currentPath = `${pathname}${hash}`;

  const isLinkActive = (to) => {
    if (to === '/') return pathname === '/';
    if (to.includes('#')) return currentPath === to;
    if (to === '/products') return pathname.startsWith('/products');
    return pathname === to && !hash;
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-zinc-200">
      <div className="w-full pl-[15px] pr-5 sm:pr-6 lg:pr-8 h-20 sm:h-24 flex items-center justify-between gap-6">
        <Link
          to="/"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 rounded py-1"
          aria-label="FP Technologies Home"
        >
          <motion.img
            src="/images/logo-light.png"
            alt="FP Technologies — For The People Technologies"
            className="h-10 sm:h-12 w-auto object-contain object-left"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={SPRING_SNAPPY}
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active = isLinkActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className="relative px-3.5 py-2 text-sm transition-colors duration-150 whitespace-nowrap"
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={SPRING_SNAPPY}
                    className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-zinc-950"
                  />
                )}
                <span
                  className={
                    active
                      ? 'font-semibold text-zinc-950'
                      : 'font-medium text-zinc-600 hover:text-zinc-950'
                  }
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded bg-zinc-950 text-white text-sm font-semibold hover:bg-zinc-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 transition-all duration-150"
          >
            Get in Touch
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-zinc-200 text-zinc-950 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE_DRAMATIC }}
            className="md:hidden border-t border-zinc-200 bg-white overflow-hidden"
          >
            <div className="px-5 py-4 space-y-1">
              {NAV_LINKS.map((item) => {
                const active = isLinkActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`block px-3 py-2.5 rounded text-base ${
                      active
                        ? 'font-semibold bg-zinc-100 text-zinc-950'
                        : 'font-medium text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3">
                <Link
                  to="/contact"
                  className="block w-full text-center px-5 py-3 rounded bg-zinc-950 text-white text-base font-semibold hover:bg-zinc-800"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
