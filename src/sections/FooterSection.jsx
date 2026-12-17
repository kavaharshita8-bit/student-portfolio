import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, Rocket } from 'lucide-react';

export function FooterSection({ ownerName, navLinks, socials, contactDetails, copyright }) {
  const [launching, setLaunching] = useState(false);

  const handleBackToTop = () => {
    setLaunching(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => setLaunching(false), 750);
  };

  const emailItem = contactDetails.find((d) => d.type === 'email');
  const phoneItem = contactDetails.find((d) => d.type === 'phone');

  return (
    <footer className="relative border-t border-accent-violet/15 px-4 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          {/* Owner Identity & Contact Quick Links */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-studio-gradient font-display text-sm font-bold text-white shadow-neon-violet">
                HK
              </span>
              <span className="font-display text-xl font-bold text-studio-text">{ownerName}</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-studio-muted sm:text-sm">
              {emailItem && (
                <a
                  href={emailItem.href}
                  className="inline-flex items-center gap-1.5 transition hover:text-accent-magenta"
                >
                  <Mail className="h-3.5 w-3.5 text-accent-magenta" />
                  <span>{emailItem.label}</span>
                </a>
              )}
              {phoneItem && (
                <a
                  href={phoneItem.href}
                  className="inline-flex items-center gap-1.5 transition hover:text-accent-cyan"
                >
                  <Phone className="h-3.5 w-3.5 text-accent-cyan" />
                  <span>{phoneItem.label}</span>
                </a>
              )}
            </div>
          </div>

          {/* Existing Navigation Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2.5">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-xs font-medium text-studio-muted transition hover:text-studio-text sm:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Official Social Links + Back-to-Top Rocket */}
          <div className="flex items-center gap-3">
            <a
              href={socials.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              aria-label="Harshita Kava LinkedIn"
              className="glass-studio flex h-10 w-10 items-center justify-center rounded-full text-studio-text transition hover:-translate-y-1 hover:border-accent-cyan/70 hover:text-accent-cyan"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={socials.github.href}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              aria-label="Harshita Kava GitHub"
              className="glass-studio flex h-10 w-10 items-center justify-center rounded-full text-studio-text transition hover:-translate-y-1 hover:border-accent-magenta/70 hover:text-accent-magenta"
            >
              <Github className="h-4 w-4" />
            </a>

            <motion.button
              type="button"
              onClick={handleBackToTop}
              data-magnetic
              aria-label="Back to top"
              whileHover={{ y: -3 }}
              className="glass-studio ml-2 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-studio-text transition hover:border-accent-gold/60"
            >
              <motion.span
                animate={launching ? { y: -24, opacity: 0 } : { y: 0, opacity: 1 }}
                transition={{ duration: 0.45 }}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-studio-gradient text-white"
              >
                <Rocket className="h-3.5 w-3.5 -rotate-45" />
              </motion.span>
              <span>Top</span>
            </motion.button>
          </div>
        </div>

        <div className="border-t border-accent-violet/15 pt-6 text-center text-xs text-studio-muted sm:text-left sm:text-sm">
          {copyright}
        </div>
      </div>
    </footer>
  );
}
