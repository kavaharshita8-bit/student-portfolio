import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, ExternalLink, Maximize2, X } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TiltCard } from '../components/ui/TiltCard';

export function ProjectsSection({ data }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative px-4 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="08 / Selected Work" title={data.sectionTitle} />

        <div className="grid gap-8 md:grid-cols-2">
          {data.items.map((project, idx) => (
            <motion.div
              key={project.id}
              layoutId={`project-card-${project.id}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.12, duration: 0.6 }}
            >
              <TiltCard className="glass-studio group flex h-full flex-col rounded-3xl">
                {/* Layered 3D Code Visual Stage */}
                <div
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedProject(project);
                  }}
                  className="relative flex h-56 cursor-pointer items-center justify-center overflow-hidden border-b border-accent-violet/15 bg-gradient-to-br from-accent-violet/15 via-accent-magenta/10 to-accent-gold/10 p-6"
                >
                  <motion.div
                    layoutId={`project-art-${project.id}`}
                    className="font-mono text-2xl font-bold tracking-tight gradient-text transition duration-500 group-hover:scale-110 sm:text-3xl"
                  >
                    {project.codeArt}
                  </motion.div>

                  {/* Hover reveal tech chips & expand badge */}
                  <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 opacity-90 transition duration-300 group-hover:opacity-100">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-accent-violet/20 bg-white/85 px-2.5 py-0.5 text-[11px] font-medium text-studio-text shadow-sm backdrop-blur-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-studio-text shadow-sm backdrop-blur-md">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <motion.h3
                    layoutId={`project-title-${project.id}`}
                    className="font-display text-2xl font-bold text-studio-text"
                  >
                    {project.title}
                  </motion.h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-studio-muted">{project.description}</p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        data-magnetic
                        className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition ${
                          link.variant === 'primary'
                            ? 'bg-studio-gradient text-white shadow-neon-magenta hover:brightness-110'
                            : 'border border-accent-violet/25 bg-white/80 text-studio-text hover:border-accent-violet/60'
                        }`}
                      >
                        {link.label === 'Code' ? <Code2 className="h-3.5 w-3.5" /> : <ExternalLink className="h-3.5 w-3.5" />}
                        {link.label}
                      </a>
                    ))}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="ml-auto text-xs font-semibold text-accent-gold transition hover:underline"
                    >
                      Inspect Details
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Shared-Element Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[92] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              layoutId={`project-card-${selectedProject.id}`}
              onClick={(e) => e.stopPropagation()}
              className="glass-studio relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white/95"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project detail"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-accent-violet/20 bg-white/90 text-studio-text shadow-sm"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex h-52 items-center justify-center border-b border-accent-violet/15 bg-gradient-to-br from-accent-violet/15 via-accent-magenta/10 to-accent-gold/10">
                <motion.div
                  layoutId={`project-art-${selectedProject.id}`}
                  className="font-mono text-3xl font-bold gradient-text sm:text-4xl"
                >
                  {selectedProject.codeArt}
                </motion.div>
              </div>

              <div className="p-6 sm:p-8">
                <motion.h3
                  layoutId={`project-title-${selectedProject.id}`}
                  className="font-display text-3xl font-bold text-studio-text"
                >
                  {selectedProject.title}
                </motion.h3>
                <p className="mt-4 text-base leading-relaxed text-studio-muted">{selectedProject.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-accent-violet/20 bg-accent-violet/10 px-3 py-1 text-xs font-medium text-studio-text"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  {selectedProject.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                        link.variant === 'primary'
                          ? 'bg-studio-gradient text-white shadow-neon-magenta'
                          : 'border border-accent-violet/25 bg-white text-studio-text'
                      }`}
                    >
                      {link.label}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
