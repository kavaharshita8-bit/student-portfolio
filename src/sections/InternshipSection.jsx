import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TiltCard } from '../components/ui/TiltCard';

gsap.registerPlugin(ScrollTrigger);

export function InternshipSection({ data, isLowPower }) {
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);

  useEffect(() => {
    if (isLowPower || !sectionRef.current || !progressLineRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            end: 'bottom 75%',
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray('.intern-card-3d').forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, x: idx % 2 === 0 ? -36 : 36, rotateX: 10 },
          {
            opacity: 1,
            x: 0,
            rotateX: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [isLowPower]);

  return (
    <section id="internship" className="relative px-4 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="04 / Industry" title={data.sectionTitle} />

        <div ref={sectionRef} className="relative mx-auto max-w-4xl pl-12 sm:pl-16">
          <div aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-1 rounded-full bg-accent-violet/15" />
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-1 origin-top rounded-full bg-studio-gradient shadow-neon-violet"
          />

          <div className="space-y-8">
            {data.items.map((item) => (
              <div key={item.id} className="intern-card-3d perspective-1200 relative">
                <div
                  aria-hidden="true"
                  className="absolute -left-12 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-accent-magenta/30 bg-white text-accent-magenta shadow-neon-magenta sm:-left-16"
                >
                  <Briefcase className="h-4 w-4" />
                </div>

                <TiltCard className="glass-studio rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-accent-violet/10 pb-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-studio-text">{item.role}</h3>
                      <h4 className="mt-1 text-base font-semibold gradient-text">{item.company}</h4>
                    </div>
                    <span className="rounded-full border border-accent-violet/35 bg-accent-violet/15 px-3.5 py-1 font-mono text-xs font-medium text-accent-violet">
                      {item.date}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-studio-muted">
                    {item.details.map((bullet, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-magenta" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-accent-violet/20 bg-white/75 px-3 py-1 text-xs font-medium text-studio-text"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
