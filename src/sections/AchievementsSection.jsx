import { motion } from 'framer-motion';
import { Award, Medal, Trophy, ZoomIn } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';

export function AchievementsSection({ data, onOpenLightbox }) {
  const iconForItem = (id) => {
    if (id === 'judo') return Trophy;
    if (id === 'relay') return Medal;
    return Award;
  };

  return (
    <section id="achievements" className="relative overflow-hidden px-4 py-20 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="06 / Honors" title={data.sectionTitle} />

        {/* Modern Achievement Timeline */}
        <div className="relative pl-10 sm:pl-14">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 w-0.5 rounded-full bg-gradient-to-b from-accent-gold via-accent-magenta to-accent-violet sm:left-6"
          />

          <div className="space-y-8">
            {data.items.map((item, idx) => {
              const Icon = iconForItem(item.id);
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.1, duration: 0.55 }}
                  className="relative"
                >
                  {/* Timeline Node Icon */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-10 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-accent-gold/35 bg-white text-accent-gold shadow-neon-violet sm:-left-14 sm:h-10 sm:w-10"
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>

                  <div className="glass-studio flex flex-col gap-5 rounded-3xl p-5 transition duration-300 hover:border-accent-magenta/40 sm:flex-row sm:items-center sm:p-7">
                    {item.image ? (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox({
                            src: item.fullImage || item.image,
                            alt: item.alt,
                            title: item.title,
                            subtitle: item.description,
                          })
                        }
                        className="group relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-accent-violet/15 bg-white/80 p-2 focus:outline-none focus:ring-2 focus:ring-accent-gold"
                      >
                        <img
                          src={item.image}
                          alt={item.alt}
                          loading="lazy"
                          className="h-full w-full object-contain transition duration-300 group-hover:scale-110"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-white/85 opacity-0 transition group-hover:opacity-100">
                          <ZoomIn className="h-4 w-4 text-studio-text" />
                        </span>
                      </button>
                    ) : (
                      <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-accent-violet/15 bg-gradient-to-br from-accent-violet/15 to-accent-magenta/15">
                        <Award className="h-10 w-10 text-accent-violet" aria-hidden="true" />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-accent-gold">
                        {item.category}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-studio-text sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-studio-muted">{item.description}</p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
