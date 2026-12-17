import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Sparkles, User } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TiltCard } from '../components/ui/TiltCard';

export function AboutSection({ data, illustration }) {
  const bioSentences = data.bio.match(/[^.!?]+[.!?]+/g) || [data.bio];

  const iconByLabel = {
    Name: User,
    Role: Sparkles,
    Email: Mail,
    Location: MapPin,
    Passions: Sparkles,
  };

  return (
    <section id="about" className="relative px-4 py-20 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="01 / Identity" title={data.sectionTitle} />

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Clean Framed Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="flex lg:col-span-5"
          >
            <TiltCard className="glass-studio flex w-full flex-col items-center justify-center rounded-3xl p-6 sm:p-8">
              <div className="relative flex w-full items-center justify-center overflow-hidden rounded-full border border-accent-violet/15 bg-gradient-to-br from-accent-violet/10 via-accent-magenta/10 to-accent-cyan/10 p-6">
                <img
                  src={illustration.src}
                  alt={illustration.alt}
                  loading="lazy"
                  className="max-h-72 w-auto object-contain sm:max-h-80"
                />
              </div>
            </TiltCard>
          </motion.div>

          {/* Right: Editorial Bio + Personal Info */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <TiltCard maxTilt={5} className="glass-studio rounded-3xl p-6 sm:p-9">
              <h3 className="font-display text-2xl font-bold text-studio-text sm:text-3xl">{data.whoIAmTitle}</h3>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-studio-muted sm:text-base">
                {bioSentences.map((sentence, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ delay: idx * 0.08, duration: 0.5 }}
                  >
                    {sentence.trim()}
                  </motion.p>
                ))}
              </div>

              <div className="mt-7">
                <a
                  href={data.ctaHref}
                  data-magnetic
                  className="inline-flex items-center gap-2 rounded-full bg-studio-gradient px-6 py-3 text-sm font-semibold text-white shadow-neon-violet transition hover:brightness-110"
                >
                  {data.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </TiltCard>

            <TiltCard maxTilt={5} className="glass-studio rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-studio-text">{data.personalInfoTitle}</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {data.personalInfo.map((item) => {
                  const Icon = iconByLabel[item.label] || Sparkles;
                  return (
                    <li
                      key={item.label}
                      className={`flex items-start gap-3 rounded-2xl border border-accent-violet/15 bg-white/75 p-3.5 text-sm ${
                        item.label === 'Passions' ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent-magenta" aria-hidden="true" />
                      <div className="min-w-0">
                        <span className="font-semibold text-studio-text">{item.label}: </span>
                        <span className="break-words text-studio-muted">{item.value}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
