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
    if (!section || !grid || !heading) return;

    const cards = gsap.utils.toArray<HTMLElement>('.category-card', grid);
    const kicker = heading.querySelector<HTMLElement>('.maleka-category-heading-kicker');
    const title = heading.querySelector<HTMLElement>('h2');
    const titleParts = title ? (Array.from(title.children) as HTMLElement[]) : [];
    const description = heading.querySelector<HTMLElement>('p');
    const headingItems = [kicker, title, description].filter(
      (item): item is HTMLElement => item !== null,
    );

    const orbitPaths = magicLayer
      ? gsap.utils.toArray<SVGPathElement>('[data-magic-path^="orbit"]', magicLayer)
      : [];
    const sweepPaths = magicLayer
      ? gsap.utils.toArray<SVGPathElement>('[data-magic-path^="sweep"]', magicLayer)
      : [];
    const orbitMain = magicLayer?.querySelector<SVGPathElement>('[data-magic-path="orbit-main"]');
    const sweepMain = magicLayer?.querySelector<SVGPathElement>('[data-magic-path="sweep-main"]');
    const sparks = magicLayer
      ? Array.from(magicLayer.querySelectorAll<SVGCircleElement>('.maleka-category-magic-spark'))
      : [];
    const orbitSparks = sparks.slice(0, 4);
    const sweepSparks = sparks.slice(4);

    // Geometry is measured at the moment the section enters the viewport so
    // the same reveal adapts to the real heading/grid positions on every device.
    const buildMagicPaths = () => {
      const svg = magicLayer?.querySelector<SVGSVGElement>('svg');
      if (!svg || !orbitMain || !sweepMain) return;

      const sectionRect = section.getBoundingClientRect();
      const headingNodes = [kicker, title, description].filter(
        (item): item is HTMLElement => item !== null,
      );
      const headingRects = headingNodes.map((item) => item.getBoundingClientRect());
      const gridRect = grid.getBoundingClientRect();
      if (!headingRects.length || !gridRect.width) return;

      const width = Math.max(1, section.clientWidth);
      const height = Math.max(section.scrollHeight, section.clientHeight, 1);
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

      const headingLeft = Math.min(...headingRects.map((rect) => rect.left)) - sectionRect.left;
      const headingRight = Math.max(...headingRects.map((rect) => rect.right)) - sectionRect.left;
      const headingTop = Math.min(...headingRects.map((rect) => rect.top)) - sectionRect.top;
      const headingBottom = Math.max(...headingRects.map((rect) => rect.bottom)) - sectionRect.top;

      const orbitLeft = Math.max(8, headingLeft - 22);
      const orbitRight = Math.min(width - 8, headingRight + 22);
      const orbitTop = Math.max(8, headingTop - 12);
      const orbitBottom = Math.min(height - 8, headingBottom + 12);
      const centerX = (orbitLeft + orbitRight) / 2;

      const orbitD = [
        `M ${centerX} ${orbitTop}`,
        `C ${orbitRight + 18} ${orbitTop - 4}, ${orbitRight + 22} ${orbitBottom + 5}, ${centerX} ${orbitBottom}`,
        `C ${orbitLeft - 22} ${orbitBottom + 5}, ${orbitLeft - 18} ${orbitTop - 4}, ${centerX} ${orbitTop}`,
      ].join(' ');
      const orbitGlow = magicLayer?.querySelector<SVGPathElement>('[data-magic-path="orbit-glow"]');
      [orbitGlow, orbitMain].forEach((path) => path?.setAttribute('d', orbitD));

      const gridLeft = gridRect.left - sectionRect.left;
      const gridRight = gridRect.right - sectionRect.left;
      const gridTop = gridRect.top - sectionRect.top;
      const startY = Math.min(height - 12, orbitBottom + 18);
      const endY = Math.min(height - 8, gridTop + Math.min(18, gridRect.height * 0.035));
      const entryX = gridLeft + gridRect.width * 0.045;
      const finishX = gridRight - gridRect.width * 0.045;
      const sweepD = [
        `M ${centerX} ${startY}`,
        `C ${centerX + (entryX - centerX) * 0.28} ${startY + 42}, ${entryX - gridRect.width * 0.035} ${endY - 44}, ${entryX} ${endY}`,
        `C ${entryX + gridRect.width * 0.23} ${endY + 14}, ${gridLeft + gridRect.width * 0.7} ${endY + 14}, ${finishX} ${endY - 2}`,
      ].join(' ');
      const sweepGlow = magicLayer?.querySelector<SVGPathElement>('[data-magic-path="sweep-glow"]');
      [sweepGlow, sweepMain].forEach((path) => path?.setAttribute('d', sweepD));

      const placeSparks = (path: SVGPathElement | null, group: SVGCircleElement[], positions: number[]) => {
        if (!path) return;
        const total = path.getTotalLength();
        group.forEach((spark, index) => {
          const point = path.getPointAtLength(total * positions[index]);
          spark.setAttribute('cx', String(point.x));
          spark.setAttribute('cy', String(point.y));
        });
      };
      placeSparks(orbitMain, orbitSparks, [0.12, 0.34, 0.62, 0.86]);
      placeSparks(sweepMain, sweepSparks, [0.17, 0.4, 0.67, 0.9]);
    };

    const media = gsap.matchMedia();
    let refreshFrame: number | null = null;

    const scheduleRefresh = () => {
      if (refreshFrame !== null) window.cancelAnimationFrame(refreshFrame);
      refreshFrame = window.requestAnimationFrame(() => {
        refreshFrame = null;
        ScrollTrigger.refresh();
      });
    };

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const timeline = gsap.timeline({
          defaults: { ease: 'power2.out', overwrite: 'auto' },
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            toggleActions: 'play none none none',
            once: true,
            invalidateOnRefresh: true,
            onEnter: buildMagicPaths,
          },
        });

        if (kicker) {
          timeline.fromTo(
            kicker,
            { autoAlpha: 0, y: 9 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.48,
              clearProps: 'transform,opacity,visibility',
            },
            0.12,
          );
        }

        if (titleParts.length) {
          timeline.fromTo(
            titleParts,
            { autoAlpha: 0, y: 14 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.68,
              stagger: 0.12,
              ease: 'power2.out',
              clearProps: 'transform,opacity,visibility',
            },
            0.24,
          );
        } else if (title) {
          timeline.fromTo(
            title,
            { autoAlpha: 0, y: 12 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.68,
              clearProps: 'transform,opacity,visibility',
            },
            0.24,
          );
        }

        if (description) {
          timeline.fromTo(
            description,
            { autoAlpha: 0, y: 10 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.58,
              clearProps: 'transform,opacity,visibility',
            },
            0.68,
          );
        }

        if (orbitPaths.length) {
          timeline.fromTo(
            orbitPaths,
            { autoAlpha: 0, strokeDashoffset: 1 },
            {
              autoAlpha: 0.92,
              strokeDashoffset: 0,
              duration: 1.08,
              ease: 'power1.inOut',
            },
            0.02,
          );
          timeline.to(orbitPaths, { autoAlpha: 0, duration: 0.42, ease: 'power1.out' }, 1.12);
        }

        if (orbitSparks.length) {
          timeline.fromTo(
            orbitSparks,
            { autoAlpha: 0, scale: 0.35 },
            {
              autoAlpha: 0.72,
              scale: 1,
              duration: 0.34,
              stagger: 0.055,
              ease: 'power2.out',
            },
            0.54,
          );
          timeline.to(
            orbitSparks,
            { autoAlpha: 0, scale: 0.45, duration: 0.38, stagger: 0.045 },
            1.2,
          );
        }

        if (sweepPaths.length) {
          timeline.fromTo(
            sweepPaths,
            { autoAlpha: 0, strokeDashoffset: 1 },
            {
              autoAlpha: 0.88,
              strokeDashoffset: 0,
              duration: 1.16,
              ease: 'power1.inOut',
            },
            1.06,
          );
          timeline.to(sweepPaths, { autoAlpha: 0, duration: 0.46, ease: 'power1.out' }, 2.42);
        }

        if (sweepSparks.length) {
          timeline.fromTo(
            sweepSparks,
            { autoAlpha: 0, scale: 0.3 },
            {
              autoAlpha: 0.68,
              scale: 1,
              duration: 0.32,
              stagger: 0.06,
              ease: 'power2.out',
            },
            1.68,
          );
          timeline.to(
            sweepSparks,
            { autoAlpha: 0, scale: 0.35, duration: 0.4, stagger: 0.045 },
            2.22,
          );
        }

        if (cards.length) {
          // Opacity-only reveal keeps every card frame and its hit area fixed.
          timeline.fromTo(
            cards,
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 0.68,
              stagger: { each: 0.085, from: 'center' },
              ease: 'power2.out',
              clearProps: 'opacity,visibility',
            },
            1.43,
          );
        }
      }, section);

      scheduleRefresh();
      return () => ctx.revert();
    }, section);

    media.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set([...headingItems, ...cards], { clearProps: 'all' });
      if (magicLayer) gsap.set(magicLayer, { autoAlpha: 0 });
    }, section);

    scheduleRefresh();

    return () => {
      media.revert();
      if (refreshFrame !== null) window.cancelAnimationFrame(refreshFrame);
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
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          focusable="false"
        >
          <defs>
            <linearGradient id="maleka-category-silver-reveal-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c8d5df" stopOpacity="0.08" />
              <stop offset="24%" stopColor="#dce7ef" stopOpacity="0.72" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.96" />
              <stop offset="76%" stopColor="#c7d4df" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#dce7ef" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          <path
            data-magic-path="orbit-glow"
            fill="none"
            stroke="#dce7ef"
            strokeWidth="4.5"
            strokeOpacity="0.13"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
          />
          <path
            data-magic-path="orbit-main"
            fill="none"
            stroke="url(#maleka-category-silver-reveal-gradient)"
            strokeWidth="1.35"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
          />
          <path
            data-magic-path="sweep-glow"
            fill="none"
            stroke="#dce7ef"
            strokeWidth="4.5"
            strokeOpacity="0.12"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
          />
          <path
            data-magic-path="sweep-main"
            fill="none"
            stroke="url(#maleka-category-silver-reveal-gradient)"
            strokeWidth="1.35"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
          />

          <g>
            {Array.from({ length: 8 }, (_, index) => (
              <circle
                key={index}
                className="maleka-category-magic-spark"
                cx="0"
                cy="0"
                r={index % 3 === 0 ? 1.8 : 1.25}
                fill="#eaf2f7"
                opacity="0"
              />
            ))}
          </g>
        </svg>
      </div>
    </section>
  );
};

export default Categories;
