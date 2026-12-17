import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export function Navbar({ logoText, navLinks, activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <nav
          aria-label="Primary Navigation"
          className={`flex w-full max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 ${
            scrolled
              ? 'glass-studio shadow-glass-card'
              : 'border border-accent-violet/15 bg-white/60 backdrop-blur-md shadow-sm'
          }`}
        >
          {/* Morphing HK Logo */}
          <motion.a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            data-magnetic
            whileHover={{ scale: 1.06 }}
            className="group relative flex items-center gap-2 rounded-full px-3 py-1.5 font-display text-lg font-bold tracking-wider"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-studio-gradient text-sm font-bold text-white shadow-neon-violet transition-all duration-300 group-hover:rotate-6 group-hover:rounded-full">
              {logoText}
            </span>
            <span className="hidden text-sm font-semibold text-studio-text transition-colors sm:inline">
              Harshita
            </span>
          </motion.a>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200 xl:text-[13px] ${
                      isActive ? 'text-white' : 'text-studio-muted hover:text-studio-text'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-full bg-studio-gradient shadow-neon-violet"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-accent-violet/20 bg-white/80 text-studio-text shadow-sm"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 6%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-studio-bg/95 p-6 text-studio-text backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-studio-gradient font-display text-base font-bold text-white">
                {logoText}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-accent-violet/20 bg-white/80 text-studio-text"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="my-auto flex flex-col gap-3">
              {navLinks.map((link, idx) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`block font-display text-2xl font-semibold transition ${
                      activeSection === link.id ? 'gradient-text' : 'text-studio-muted hover:text-studio-text'
                    }`}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <p className="text-xs text-studio-muted">Harshita Kava — Portfolio</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
