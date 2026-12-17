import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Github, Linkedin } from 'lucide-react';
import { TechGlyph } from '../components/ui/TechGlyph';

const HeroScene = lazy(() => import('../components/three/HeroScene'));

export function HeroSection({ data, socials, isLowPower }) {
  const [typedRole, setTypedRole] = useState('');
  const [parallax, setParallax] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const heroRef = useRef(null);

  // Cycle through animated professional roles
  useEffect(() => {
    const roles = data.roles && data.roles.length > 0 ? data.roles : [data.role];
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timeoutId;

    const tick = () => {
      const currentTarget = roles[roleIdx];
      if (!deleting) {
        charIdx += 1;
        setTypedRole(currentTarget.slice(0, charIdx));
        if (charIdx >= currentTarget.length) {
          deleting = true;
          timeoutId = window.setTimeout(tick, 1800);
          return;
        }
        timeoutId = window.setTimeout(tick, 80);
      } else {
        charIdx -= 1;
        setTypedRole(currentTarget.slice(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          timeoutId = window.setTimeout(tick, 350);
          return;
        }
        timeoutId = window.setTimeout(tick, 45);
      }
    };

    timeoutId = window.setTimeout(tick, 450);
    return () => window.clearTimeout(timeoutId);
  }, [data.role, data.roles]);

  const handleMouseMove = (e) => {
    if (isLowPower || window.innerWidth < 768 || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      rx: -ny * 8,
      ry: nx * 10,
      tx: nx * 16,
      ty: ny * 12,
    });
  };

  const handleMouseLeave = () => {
    setParallax({ rx: 0, ry: 0, tx: 0, ty: 0 });
  };

  const nameLetters = Array.from(data.name);

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 sm:px-8 lg:px-12"
    >
      {/* Ambient studio radial glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-pulse-glow absolute -left-24 top-16 h-80 w-80 rounded-full bg-accent-violet/25 blur-[120px] sm:h-96 sm:w-96" />
        <div className="animate-pulse-glow absolute right-0 top-1/4 h-80 w-80 rounded-full bg-accent-magenta/20 blur-[135px] sm:h-[26rem] sm:w-[26rem]" />
        <div className="animate-pulse-glow absolute bottom-8 left-1/3 h-72 w-72 rounded-full bg-accent-cyan/15 blur-[125px]" />
      </div>

      {/* Interactive 3D WebGL Scene or Lightweight Fallback */}
      {!isLowPower ? (
        <Suspense fallback={null}>
          <HeroScene floatingIcons={data.floating3DIcons} />
        </Suspense>
      ) : (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-35">
          {data.floating3DIcons.map((icon, idx) => (
            <span
              key={icon.id}
              className="animate-float-slow absolute rounded-full border border-white/20 bg-white/5 px-3 py-1 font-mono text-xs text-white/80 backdrop-blur-md"
              style={{
                left: `${10 + idx * 14}%`,
                top: `${18 + (idx % 3) * 24}%`,
                animationDelay: `${idx * 0.6}s`,
              }}
            >
              {icon.label}
            </span>
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <div className="min-w-0 lg:col-span-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent-violet/20 bg-white/75 px-4 py-1.5 text-xs font-medium text-studio-muted shadow-sm backdrop-blur-md sm:text-sm"
        >
            <span className="h-2 w-2 rounded-full bg-accent-gold shadow-neon-gold" />
            {data.greeting}
          </motion.p>

          <h1 className="perspective-1200 mt-1 font-script text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            <span className="sr-only">{data.name}</span>
            <span aria-hidden="true" className="inline-flex flex-wrap">
              {nameLetters.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ opacity: 0, rotateX: -90, y: 20 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + idx * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block gradient-text drop-shadow-[0_6px_20px_rgba(236,72,153,0.3)]"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </span>
          </h1>

          <div className="my-4 h-1 w-28 rounded-full bg-studio-gradient shadow-neon-magenta" />

          {/* Animated Typing Roles */}
          <h2 className="flex min-h-[2.25rem] items-center font-display text-lg font-bold tracking-[0.14em] text-studio-text sm:text-2xl">
            <span>{typedRole || '\u00A0'}</span>
            <span className="ml-1 inline-block h-6 w-0.5 animate-pulse bg-accent-magenta" aria-hidden="true" />
          </h2>

          <p className="mt-2 text-xs font-medium text-studio-muted sm:text-sm">{data.subtitle}</p>

          {/* Core Tech Icons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.55 }}
            className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            {data.techIcons.map((tech) => (
              <motion.div
                key={tech.id}
                data-magnetic
                whileHover={{ y: -5, scale: 1.07 }}
                title={tech.name}
                aria-label={tech.name}
                className="glass-studio group flex h-12 w-12 items-center justify-center rounded-2xl transition duration-300 hover:border-accent-magenta/60 sm:h-14 sm:w-14"
              >
                <TechGlyph id={tech.id} size={26} className="transition-transform duration-300 group-hover:scale-110" />
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons + Official Social Media Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.55 }}
            className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <a
              href="#projects"
              data-magnetic
              className="group inline-flex items-center gap-2 rounded-full bg-studio-gradient px-6 py-3 text-sm font-semibold text-white shadow-neon-magenta transition hover:brightness-110"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              data-magnetic
              className="glass-studio inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-studio-text transition hover:border-accent-violet/60"
            >
              Get In Touch
            </a>

            <div className="flex items-center gap-2.5 sm:ml-2">
              <a
                href={socials.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic
                aria-label="Harshita Kava on LinkedIn"
                title="LinkedIn"
                className="glass-studio flex h-11 w-11 items-center justify-center rounded-full text-studio-text transition hover:-translate-y-1 hover:border-accent-cyan/70 hover:text-accent-cyan"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={socials.github.href}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic
                aria-label="Harshita Kava on GitHub"
                title="GitHub"
                className="glass-studio flex h-11 w-11 items-center justify-center rounded-full text-studio-text transition hover:-translate-y-1 hover:border-accent-magenta/70 hover:text-accent-magenta"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Circular/Rounded Framed Avatar Illustration + Floating Code Snippets */}
        <div className="relative flex items-center justify-center lg:col-span-6">
          <div
            className="preserve-3d relative w-full max-w-md transition-transform duration-200 ease-out sm:max-w-lg"
            style={{
              transform: `perspective(1200px) rotateX(${parallax.rx}deg) rotateY(${parallax.ry}deg)`,
            }}
          >
            {/* Floating Code Snippet Windows (Desktop/Tablet only so mobile stays clean) */}
            {data.codeSnippets.slice(0, 3).map((snippet, idx) => {
              const positions = [
                '-left-6 -top-6',
                '-right-6 top-8',
                '-left-5 bottom-2',
              ];
              return (
                <motion.div
                  key={snippet.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.45 + idx * 0.14, duration: 0.6 }}
                  style={{
                    transform: `translate3d(${parallax.tx * (idx % 2 === 0 ? 0.5 : -0.5)}px, ${
                      parallax.ty * (idx % 2 === 0 ? 0.4 : -0.4)
                    }px, 30px)`,
                  }}
                  className={`glass-studio animate-float-slow absolute z-20 hidden max-w-[200px] rounded-2xl p-3 text-[10px] shadow-glass-card md:block ${positions[idx]}`}
                >
                  <div className="mb-1.5 flex items-center gap-1.5 border-b border-white/10 pb-1">
                    <span className="h-2 w-2 rounded-full bg-rose-500" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="ml-1 font-mono text-[10px] text-studio-muted">{snippet.filename}</span>
                  </div>
                  <pre className="overflow-hidden font-mono leading-relaxed">
                    <code className="text-studio-text">{snippet.code}</code>
                  </pre>
                </motion.div>
              );
            })}

            <div
              style={{
                transform: `translate3d(${parallax.tx * -0.35}px, ${parallax.ty * 0.35}px, 36px)`,
              }}
              className="glass-studio absolute -bottom-2 right-6 z-20 hidden rounded-xl px-3 py-1.5 font-mono text-xs font-bold gradient-text md:block"
            >
              {data.codeSnippets[3].code}
            </div>

            {/* Rounded Glowing Frame Preserving Existing Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="animate-float-slow relative mx-auto flex aspect-square max-w-[340px] items-center justify-center rounded-full bg-gradient-to-br from-accent-violet/45 via-accent-magenta/40 to-accent-cyan/45 p-[2px] shadow-neon-violet sm:max-w-[420px]"
            >
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white/85 p-5 backdrop-blur-2xl sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 rounded-full bg-studio-gradient opacity-20 blur-2xl"
                />
                <img
                  src={data.illustration.src}
                  alt={data.illustration.alt}
                  draggable={false}
                  className="relative z-10 h-full w-full rounded-full object-contain drop-shadow-[0_20px_35px_rgba(139,92,246,0.28)]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
