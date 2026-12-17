import { motion } from 'framer-motion';

export function SectionHeading({ index, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14 text-center"
    >
      {index && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent-violet/30 bg-accent-violet/10 px-4 py-1 font-mono text-xs uppercase tracking-[0.22em] text-accent-violet">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-magenta" />
          {index}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-studio-text sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-studio-gradient shadow-neon-magenta" />
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-sm text-studio-muted sm:text-base">{subtitle}</p>
      )}
    </motion.div>
  );
}
