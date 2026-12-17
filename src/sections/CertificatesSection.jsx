import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ZoomIn } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';

export function CertificatesSection({ data, onOpenLightbox }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCertificates = useMemo(() => {
    if (activeFilter === 'all') return data.items;
    return data.items.filter((cert) => cert.category === activeFilter);
  }, [activeFilter, data.items]);

  const openCertificatePreview = (cert) => {
    onOpenLightbox({
      src: cert.image,
      alt: cert.alt,
      title: cert.title,
      meta: cert.duration ? `${cert.issuer} · ${cert.duration}` : cert.issuer,
      subtitle: cert.description,
      openHref: cert.verifyHref,
    });
  };

  return (
    <section id="certificates" className="relative px-4 py-20 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="07 / Credentials" title={data.sectionTitle} />

        {/* Category Filter Pills */}
        <div className="mb-10 flex flex-wrap justify-center gap-2.5">
          {data.filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              data-magnetic
              className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:px-5 sm:text-sm ${
                activeFilter === filter.id
                  ? 'bg-studio-gradient text-white shadow-neon-violet'
                  : 'glass-studio text-studio-muted hover:text-studio-text'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Responsive Certificate Gallery */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCertificates.map((cert, idx) => (
            <motion.article
              key={cert.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: (idx % 3) * 0.06, duration: 0.45 }}
              whileHover={{ y: -5 }}
              className="glass-studio group flex flex-col overflow-hidden rounded-3xl p-4 transition duration-300 hover:border-accent-magenta/45 sm:p-5"
            >
              {/* Actual Certificate Image Thumbnail with Click-to-Enlarge */}
              <button
                type="button"
                onClick={() => openCertificatePreview(cert)}
                aria-label={`Preview ${cert.title} certificate`}
                className="relative block w-full overflow-hidden rounded-2xl border border-accent-violet/10 bg-slate-100/80 focus:outline-none focus:ring-2 focus:ring-accent-magenta"
              >
                <img
                  src={cert.image}
                  alt={cert.alt}
                  loading="lazy"
                  className="h-52 w-full object-contain p-2 transition duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-studio-text opacity-0 shadow-md backdrop-blur-md transition duration-300 group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </button>

              <div className="mt-4 flex flex-1 flex-col">
                <h3 className="font-display text-lg font-bold text-studio-text">{cert.title}</h3>
                <p className="mt-0.5 text-xs font-semibold text-accent-gold">{cert.issuer}</p>
                {cert.duration && (
                  <p className="mt-1 font-mono text-[11px] text-accent-cyan">{cert.duration}</p>
                )}
                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-studio-muted sm:text-sm">
                  {cert.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openCertificatePreview(cert)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-accent-violet/20 bg-white/80 px-4 py-1.5 text-xs font-semibold text-studio-text transition hover:border-accent-magenta/60"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                    Preview
                  </button>

                  <a
                    href={cert.verifyHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-studio-gradient px-4 py-1.5 text-xs font-semibold text-white shadow-neon-violet transition hover:brightness-110"
                  >
                    {cert.verifyLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
