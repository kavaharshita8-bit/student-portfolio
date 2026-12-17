import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';

export function UniversityLifeSection({ data, onOpenLightbox }) {
  return (
    <section id="university-life" className="relative px-4 py-20 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="05 / Campus" title={data.sectionTitle} />

        {/* Responsive Image Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.07, duration: 0.55 }}
              whileHover={{ y: -6 }}
              className={`glass-studio group overflow-hidden rounded-3xl p-4 transition duration-300 hover:border-accent-violet/50 hover:shadow-neon-violet ${
                idx === 0 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: item.fullImage,
                    alt: item.alt,
                    title: item.title,
                    subtitle: item.caption,
                  })
                }
                className="relative block w-full overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-magenta"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-60"
                />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-studio-text opacity-0 shadow-md backdrop-blur-md transition duration-300 group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </button>

              <div className="mt-4 px-1 pb-2">
                <h3 className="font-display text-lg font-bold text-studio-text">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-studio-muted">{item.caption}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
