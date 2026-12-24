import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

const Categories = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const magicLayerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = cardsRef.current;
    const heading = headingRef.current;
    const magicLayer = magicLayerRef.current;
    if (!section || !grid || !heading || !magicLayer) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.category-card'));
    const cardWaves = cards.map((card) => card.querySelector<HTMLElement>('.maleka-category-card-wave')).filter(
      (item): item is HTMLElement => item !== null,
    );
    const kicker = heading.querySelector<HTMLElement>('.maleka-category-heading-kicker');
    const title = heading.querySelector<HTMLElement>('h2');
    const titleParts = title ? Array.from(title.children) as HTMLElement[] : [];
    const description = heading.querySelector<HTMLElement>('p');
    const headingParts = [kicker, ...titleParts, description].filter(
      (item): item is HTMLElement => item !== null,
    );
    const orbit = magicLayer.querySelector<SVGPathElement>('[data-magic-path="orbit"]');
    const sweep = magicLayer.querySelector<SVGPathElement>('[data-magic-path="sweep"]');
    const glow = magicLayer.querySelector<SVGPathElement>('[data-magic-path="glow"]');
    const sparks = Array.from(magicLayer.querySelectorAll<SVGCircleElement>('.maleka-category-magic-spark'));
    const svg = magicLayer.querySelector<SVGSVGElement>('svg');

    const makePaths = () => {
      if (!svg || !orbit || !sweep) return;
      const sectionRect = section.getBoundingClientRect();
      const headingRect = heading.getBoundingClientRect();
      const gridRect = grid.getBoundingClientRect();
      const width = Math.max(section.clientWidth, 1);
      const height = Math.max(section.offsetHeight, 1);
      const left = headingRect.left - sectionRect.left;
      const right = headingRect.right - sectionRect.left;
      const top = headingRect.top - sectionRect.top;
      const bottom = headingRect.bottom - sectionRect.top;
      const center = (left + right) / 2;

      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      // One clean arch around the heading — no enclosing box or visual clutter.
      orbit.setAttribute(
        'd',
        `M ${left + 8} ${bottom + 7} Q ${center} ${top - 22} ${right - 8} ${bottom + 7}`,
      );

      const gridTop = gridRect.top - sectionRect.top + 2;
      const gridCenter = (gridRect.left + gridRect.right) / 2 - sectionRect.left;
      sweep.setAttribute(
        'd',
        `M ${center} ${bottom + 12} C ${center} ${bottom + 42}, ${gridCenter} ${gridTop - 48}, ${gridCenter} ${gridTop}`,
      );
      if (glow) glow.setAttribute('d', sweep.getAttribute('d') || '');
      const orbitLength = orbit.getTotalLength();
      const sweepLength = sweep.getTotalLength();
      sparks.forEach((spark, index) => {
        const path = index < 2 ? orbit : sweep;
        const length = index < 2 ? orbitLength : sweepLength;
        const point = path.getPointAtLength(length * (index % 2 === 0 ? 0.34 : 0.72));
        spark.setAttribute('cx', String(point.x));
        spark.setAttribute('cy', String(point.y));
      });
    };

    const showImmediately = () => {
      gsap.set([...headingParts, ...cards], { clearProps: 'all', autoAlpha: 1, y: 0 });
      gsap.set([orbit, sweep, glow, ...sparks, ...cardWaves].filter(Boolean), { autoAlpha: 0 });
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      showImmediately();
      return;
    }

    makePaths();
    gsap.set(headingParts, { autoAlpha: 0, y: 10 });
    gsap.set(cards, { autoAlpha: 0 });
    gsap.set([orbit, sweep, glow, ...sparks].filter(Boolean), {
      autoAlpha: 0,
      strokeDasharray: 1,
      strokeDashoffset: 1,
    });
    gsap.set(cardWaves, { autoAlpha: 0, xPercent: 118 });

    let timeline: gsap.core.Timeline | null = null;
    let observer: IntersectionObserver | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let hasPlayed = false;

    const playEntrance = () => {
      if (hasPlayed) return;
      hasPlayed = true;
      makePaths();

      timeline = gsap.timeline({
        defaults: { ease: 'power2.out', overwrite: 'auto' },
        onComplete: () => {
          gsap.set([orbit, sweep, glow, ...sparks, ...cardWaves].filter(Boolean), { autoAlpha: 0 });
          gsap.set([...headingParts, ...cards], { clearProps: 'opacity,visibility,transform,filter' });
        },
      });

      if (orbit) {
        timeline.fromTo(orbit,
          { autoAlpha: 0, strokeDashoffset: 1 },
          { autoAlpha: 0.95, strokeDashoffset: 0, duration: 0.9, ease: 'power1.inOut' },
          0,
        );
      }
      if (kicker) timeline.to(kicker, { autoAlpha: 1, y: 0, duration: 0.48 }, 0.12);
      if (titleParts.length) {
        timeline.to(titleParts, {
          autoAlpha: 1, y: 0, duration: 0.62, stagger: 0.1, ease: 'power2.out',
        }, 0.22);
      } else if (title) {
        timeline.to(title, { autoAlpha: 1, y: 0, duration: 0.62 }, 0.22);
      }
      if (description) {
        timeline.to(description, { autoAlpha: 1, y: 0, duration: 0.5 }, 0.56);
      }
      if (sparks.length) {
        timeline.fromTo(sparks, { autoAlpha: 0, scale: 0.5 }, {
          autoAlpha: 0.78, scale: 1, duration: 0.28, stagger: 0.08,
        }, 0.72);
        timeline.to(sparks, { autoAlpha: 0, scale: 0.6, duration: 0.35 }, 1.18);
      }
      if (orbit) timeline.to(orbit, { autoAlpha: 0, duration: 0.3 }, 1.08);
      if (sweep && glow) {
        timeline.fromTo([glow, sweep],
          { autoAlpha: 0, strokeDashoffset: 1 },
          { autoAlpha: 1, strokeDashoffset: 0, duration: 1.05, stagger: 0.03, ease: 'power1.inOut' },
          1.05,
        );
        timeline.to([glow, sweep], { autoAlpha: 0, duration: 0.35 }, 2.15);
      }
      const cardEntranceAt = 1.58;
      if (cards.length) {
        timeline.fromTo(cards,
          { autoAlpha: 0, x: 24, filter: 'blur(8px)' },
          {
            autoAlpha: 1,
            x: 0,
            filter: 'blur(0px)',
            duration: 0.68,
            stagger: { each: 0.065, from: 'start' },
            ease: 'power3.out',
          },
          cardEntranceAt,
        );
      }
      if (cardWaves.length) {
        timeline.fromTo(cardWaves,
          { autoAlpha: 0, xPercent: 118 },
          {
            keyframes: [
              { xPercent: 12, autoAlpha: 0.86, duration: 0.2, ease: 'power1.out' },
              { xPercent: -118, autoAlpha: 0, duration: 0.48, ease: 'power1.inOut' },
            ],
            stagger: { each: 0.065, from: 'start' },
          },
          cardEntranceAt,
        );
      }
    };

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          playEntrance();
          observer?.disconnect();
          observer = null;
        }
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      observer.observe(section);
    } else {
      playEntrance();
    }

    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(() => {
        if (!hasPlayed) makePaths();
      });
      resizeObserver.observe(section);
    }

    return () => {
      observer?.disconnect();
      resizeObserver?.disconnect();
      timeline?.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative isolate py-24 bg-[#050505]">
      <div className="section-padding relative z-10">
        <div ref={headingRef} className="maleka-category-heading text-center mb-16">
          <span className="maleka-category-heading-kicker text-[#D4AF37] text-sm uppercase tracking-wider mb-4 block">
            انتخاب بر اساس سلیقه شما
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-['Playfair_Display'] mb-4">
            <span className="text-white">دسته‌بندی </span>
            <span className="gold-gradient">محصولات نقره</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            از انگشتر و گردنبند تا دستبند، گوشواره و ست‌های نقره؛ محصول مورد نظرتان را پیدا کنید.
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/collections?category=${category.id}`}
              className="category-card group relative overflow-hidden rounded-lg aspect-[3/4]"
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                decoding="async"
                className="category-card-image absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="maleka-category-card-overlay absolute inset-0 transition-opacity duration-300 group-hover:opacity-90" />
              <span
                aria-hidden="true"
                className="maleka-category-card-wave pointer-events-none absolute inset-0 z-[1]"
              />

              <div className="maleka-photo-content absolute inset-0 flex flex-col justify-end p-4 md:p-6">
                <div className="maleka-category-card-copy transform transition-transform duration-300 group-hover:-translate-y-2">
                  <h3 className="maleka-category-card-title text-white font-semibold text-lg md:text-xl mb-1">
                    {category.name}
                  </h3>
                  <p className="text-white/60 text-sm mb-3">مشاهده محصولات</p>
                  <div className="flex items-center gap-2 text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <span className="text-sm font-medium">مشاهده</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 border border-transparent group-hover:border-[#D4AF37]/50 rounded-lg transition-colors duration-300" />
            </Link>
          ))}
        </div>
      </div>

      <div
        ref={magicLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 select-none"
      >
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1 1" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="maleka-category-silver-reveal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d5e0e8" stopOpacity="0.08" />
              <stop offset="48%" stopColor="#f8fcff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#c5d2dc" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <path data-magic-path="glow" d="" fill="none" stroke="#dce7ef" strokeWidth="5" strokeOpacity="0.14" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
          <path data-magic-path="orbit" d="" fill="none" stroke="url(#maleka-category-silver-reveal)" strokeWidth="1.25" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
          <path data-magic-path="sweep" d="" fill="none" stroke="url(#maleka-category-silver-reveal)" strokeWidth="1.35" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
          {Array.from({ length: 4 }, (_, index) => (
            <circle key={index} className="maleka-category-magic-spark" cx="0" cy="0" r={index % 2 === 0 ? 1.8 : 1.2} fill="#f3f8fc" opacity="0" />
          ))}
        </svg>
      </div>
    </section>
  );
};

export default Categories;
