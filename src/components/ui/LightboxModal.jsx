import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';

export function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-xl sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={item.title || 'Image preview'}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-studio relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white/95 p-4 sm:p-6"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-accent-violet/20 bg-white/90 text-studio-text shadow-sm transition hover:scale-105 hover:border-accent-magenta"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex max-h-[68vh] items-center justify-center overflow-hidden rounded-2xl border border-accent-violet/10 bg-slate-100/80 p-2">
              <img
                src={item.src}
                alt={item.alt || item.title}
                className="max-h-[65vh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
              <div className="min-w-0 flex-1">
                {item.title && <h3 className="font-display text-lg font-semibold text-studio-text">{item.title}</h3>}
                {item.meta && <p className="mt-0.5 font-mono text-xs text-accent-gold">{item.meta}</p>}
                {item.subtitle && <p className="mt-1 text-sm text-studio-muted">{item.subtitle}</p>}
              </div>

              {item.openHref && (
                <a
                  href={item.openHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-studio-gradient px-4 py-2 text-xs font-semibold text-white shadow-neon-violet transition hover:brightness-110"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Verify Credential
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
