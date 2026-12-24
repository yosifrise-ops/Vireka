import { useEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const GoldScrollThreads = () => {
  const rootRef = useRef<SVGSVGElement>(null);

  const strands = useMemo(() => Array.from({ length: 18 }, (_, index) => {
    const side = index % 2 === 0 ? 'left' : 'right';
    const lane = Math.floor(index / 2);
    const y = 7 + lane * 10.2 + ((index * 17) % 7);
    const drift = ((index * 29) % 54) - 27;
    const bend = ((index * 13) % 76) - 38;
    const startX = side === 'left' ? -90 : 1090;
    const endX = side === 'left' ? 115 + (index % 4) * 28 : 885 - (index % 4) * 28;
    const c1 = side === 'left' ? 20 + bend : 980 - bend;
    const c2 = side === 'left' ? 45 + drift : 955 - drift;
    return {
      id: index,
      side,
      d: `M ${startX} ${y} C ${c1} ${y + drift}, ${c2} ${y - bend}, ${endX} ${y + drift * .55}`,
      width: index % 5 === 0 ? 1.25 : .8,
      opacity: .18 + (index % 4) * .045,
      delay: (index % 6) * .035,
    };
  }), []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const left = root.querySelector<SVGGElement>('[data-side="left"]');
    const right = root.querySelector<SVGGElement>('[data-side="right"]');
    if (!left || !right) return;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.set([left, right], { opacity: 0, x: 0 });
        gsap.to(left, {
          x: 118,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.15,
            invalidateOnRefresh: true,
          },
        });
        gsap.to(right, {
          x: -118,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.15,
            invalidateOnRefresh: true,
          },
        });
      }, root);

      return () => ctx.revert();
    }, root);

    return () => media.revert();
  }, []);

  return (
    <svg ref={rootRef} className="maleka-scroll-threads" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="maleka-thread-silver" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#687681" stopOpacity=".08" />
          <stop offset="48%" stopColor="#cbd4dc" stopOpacity=".78" />
          <stop offset="100%" stopColor="#f1f4f6" stopOpacity=".12" />
        </linearGradient>
      </defs>
      {(['left', 'right'] as const).map((side) => (
        <g key={side} data-side={side}>
          {strands.filter((strand) => strand.side === side).map((strand) => (
            <path key={strand.id} d={strand.d} fill="none" stroke="url(#maleka-thread-silver)" strokeWidth={strand.width} strokeLinecap="round" opacity={strand.opacity} />
          ))}
        </g>
      ))}
    </svg>
  );
};

export default GoldScrollThreads;
