import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TiltCard } from '../components/ui/TiltCard';

gsap.registerPlugin(ScrollTrigger);

export function EducationSection({ data, isLowPower }) {
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    if (isLowPower || !containerRef.current || !lineRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 72%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray('.edu-card-3d').forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 45,
            rotateY: index % 2 === 0 ? -14 : 14,
          },
          {
            opacity: 1,
            y: 0,
            rotateY: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [isLowPower]);

  return (
    <section id="education" className="relative px-4 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="03 / Academic Path" title={data.sectionTitle} />

        <div ref={containerRef} className="relative mx-auto max-w-5xl py-4">
          {/* Track rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-1 rounded-full bg-accent-violet/15 md:left-1/2 md:-translate-x-1/2"
          />
          {/* Scroll-filled glowing connector line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-1 origin-top rounded-full bg-studio-gradient shadow-neon-magenta md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10">
            {data.items.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 top-7 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-accent-violet/30 bg-white text-accent-gold shadow-neon-violet md:left-1/2"
                  >
                    <GraduationCap className="h-4 w-4" />
                  </div>

                  <div className={`edu-card-3d perspective-1200 pl-14 md:w-[46%] md:pl-0`}>
                    <TiltCard className="glass-studio rounded-3xl p-6 sm:p-7">
                      <span className="inline-block rounded-full border border-accent-gold/35 bg-accent-gold/10 px-3 py-1 font-mono text-xs font-semibold text-accent-gold">
                        {item.date}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold text-studio-text">{item.title}</h3>
                      <h4 className="mt-1 text-sm font-semibold text-accent-magenta">{item.institution}</h4>
                      <p className="mt-3 text-sm leading-relaxed text-studio-muted">
                        {item.description}
                        <strong className="font-semibold text-studio-text">{item.highlight}</strong>
                        {item.descriptionSuffix}
                      </p>
                    </TiltCard>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
