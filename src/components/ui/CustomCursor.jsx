import { useEffect, useRef, useState } from 'react';

/**
 * Custom animated cursor with trailing ring and magnetic pull on buttons/links.
 */
export function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let magneticTarget = null;
    let rafId = 0;

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target.closest('a, button, [data-magnetic]');
      if (target) {
        setHovering(true);
        if (target.hasAttribute('data-magnetic')) {
          magneticTarget = target;
          const rect = target.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
          target.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
        }
      } else {
        setHovering(false);
        if (magneticTarget) {
          magneticTarget.style.transform = '';
          magneticTarget = null;
        }
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(rafId);
      if (magneticTarget) magneticTarget.style.transform = '';
    };
  }, []);

  return (
    <div className="custom-cursor-layer pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-gradient-to-tr from-accent-violet via-accent-magenta to-accent-gold shadow-neon-magenta transition-opacity duration-200"
      />
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 rounded-full border transition-all duration-200 ${
          hovering
            ? '-ml-6 -mt-6 h-12 w-12 border-accent-magenta/80 bg-accent-magenta/10 backdrop-blur-[2px]'
            : '-ml-4 -mt-4 h-8 w-8 border-accent-violet/50'
        }`}
      />
    </div>
  );
}
