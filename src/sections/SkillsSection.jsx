import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TechGlyph } from '../components/ui/TechGlyph';

export function SkillsSection({ data }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeSkill, setActiveSkill] = useState(data.categories[0].items[0]);

  const visibleCategories = useMemo(() => {
    if (selectedCategory === 'all') return data.categories;
    return data.categories.filter((c) => c.id === selectedCategory);
  }, [selectedCategory, data.categories]);

  const allSkills = useMemo(() => data.categories.flatMap((c) => c.items), [data.categories]);

  return (
    <section id="skills" className="relative px-4 py-20 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index={data.badge}
          title={
            <>
              {data.title} <span className="gradient-text">{data.titleHighlight}</span>
            </>
          }
          subtitle={data.subtitle}
        />

        {/* Sleek Category Filter Pills + Live Focus Pill */}
        <div className="mb-10 flex flex-col items-center justify-between gap-4 lg:flex-row">
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              data-magnetic
              className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                selectedCategory === 'all'
                  ? 'bg-studio-gradient text-white shadow-neon-violet'
                  : 'glass-studio text-studio-muted hover:text-studio-text'
              }`}
            >
              All Categories
            </button>
            {data.categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                data-magnetic
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  selectedCategory === category.id
                    ? 'bg-studio-gradient text-white shadow-neon-violet'
                    : 'glass-studio text-studio-muted hover:text-studio-text'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>

          {/* Live Inspected Skill Readout */}
          <div className="glass-studio flex items-center gap-3 rounded-full px-4 py-2 text-xs">
            <span className="h-2 w-2 animate-pulse rounded-full" style={{ backgroundColor: activeSkill.color }} />
            <TechGlyph id={activeSkill.id} size={18} />
            <span className="font-display font-semibold text-studio-text">{activeSkill.name}</span>
            <span className="hidden text-studio-muted sm:inline">· {activeSkill.note}</span>
          </div>
        </div>

        {/* Architectural Categorized Studio Showcase — No Traditional Rectangular Skill Cards */}
        <div className="glass-studio overflow-hidden rounded-[2rem] px-5 py-3 sm:px-10 sm:py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="divide-y divide-accent-violet/15"
            >
              {visibleCategories.map((category, catIdx) => (
                <div
                  key={category.id}
                  className="grid gap-6 py-8 first:pt-5 last:pb-5 lg:grid-cols-12 lg:items-start lg:gap-10"
                >
                  {/* Left Editorial Category Rail */}
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-3">
                      <span className="relative flex h-3 w-3 items-center justify-center">
                        <span
                          className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-45"
                          style={{ backgroundColor: category.accent }}
                        />
                        <span
                          className="relative inline-flex h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: category.accent }}
                        />
                      </span>
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-studio-muted">
                        0{catIdx + 1}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-studio-text sm:text-2xl">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-studio-muted sm:text-sm">
                      {category.subtitle}
                    </p>
                    <div
                      className="mt-4 h-0.5 w-14 rounded-full"
                      style={{ backgroundColor: category.accent }}
                    />
                  </div>

                  {/* Right Open Typographic Icon Matrix (No Card Boxes) */}
                  <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
                    {category.items.map((skill) => {
                      const isActive = activeSkill.id === skill.id;
                      return (
                        <motion.button
                          key={skill.id}
                          type="button"
                          onMouseEnter={() => setActiveSkill(skill)}
                          onFocus={() => setActiveSkill(skill)}
                          onClick={() => setActiveSkill(skill)}
                          whileHover={{ x: 4 }}
                          className="group relative flex items-center gap-3.5 border-b border-accent-violet/10 pb-3.5 text-left transition-colors duration-200 hover:border-accent-magenta/40 focus:outline-none"
                        >
                          {/* Floating Circular Glyph */}
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-110 ${
                              isActive
                                ? 'border-accent-magenta/50 bg-white shadow-sm'
                                : 'border-accent-violet/15 bg-white/75'
                            }`}
                            style={{
                              boxShadow: isActive ? `0 6px 18px ${skill.color}28` : undefined,
                            }}
                          >
                            <TechGlyph id={skill.id} size={22} />
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="truncate font-display text-sm font-semibold text-studio-text sm:text-base">
                                {skill.name}
                              </span>
                              <span
                                aria-hidden="true"
                                className={`h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300 ${
                                  isActive ? 'scale-150 opacity-100' : 'opacity-50 group-hover:scale-125 group-hover:opacity-100'
                                }`}
                                style={{ backgroundColor: skill.color }}
                              />
                            </div>
                            <p className="truncate text-xs text-studio-muted">{skill.note}</p>
                          </div>

                          {/* Subtle Animated Underline Sweep */}
                          <span
                            aria-hidden="true"
                            className={`absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-300 ${
                              isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-80'
                            }`}
                            style={{ backgroundColor: skill.color }}
                          />
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Continuous Tech Ribbon */}
        <div className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="flex w-max gap-6 py-2"
          >
            {[...allSkills, ...allSkills].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex items-center gap-2 text-xs font-medium text-studio-muted"
              >
                <TechGlyph id={item.id} size={16} />
                <span>{item.name}</span>
                <span className="ml-3 text-accent-violet/35">/</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
