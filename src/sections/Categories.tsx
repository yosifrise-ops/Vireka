import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

const Categories = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const atmosphereRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const atmosphere = atmosphereRef.current;
    const grid = cardsRef.current;
    const heading = headingRef.current;
    if (!section || !atmosphere || !grid || !heading) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.category-card'));
    const leftCurtains = Array.from(grid.querySelectorAll<HTMLElement>('.category-curtain-left'));
    const rightCurtains = Array.from(grid.querySelectorAll<HTMLElement>('.category-curtain-right'));
    const waves = Array.from(atmosphere.querySelectorAll<SVGPathElement>('[data-atmosphere-wave]'));
    const kicker = heading.querySelector<HTMLElement>('.maleka-category-heading-kicker');
    const title = heading.querySelector<HTMLElement>('h2');
    const titleParts = title ? Array.from(title.children) as HTMLElement[] : [];
    const description = heading.querySelector<HTMLElement>('p');
    const headingParts = [kicker, ...titleParts, description].filter(
      (item): item is HTMLElement => item !== null,
    );

    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    // Data Saver is a network preference, not an accessibility request to disable motion.
    // Keep the one-shot category reveal available on mobile; only skip the perpetual ambient drift.
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowDataMode = connection?.saveData === true
      || ['slow-2g', '2g'].includes(connection?.effectiveType || '');

    if (reducedMotion) {
      gsap.set([...headingParts, ...cards], {
        clearProps: 'all',
        autoAlpha: 1,
        x: 0,
        y: 0,
      });
      gsap.set(leftCurtains, { xPercent: -100, autoAlpha: 0 });
      gsap.set(rightCurtains, { xPercent: 100, autoAlpha: 0 });
      gsap.set(atmosphere, { autoAlpha: 0.72 });
      gsap.set(waves, { autoAlpha: 0.72, xPercent: 0 });
      return;
    }

    gsap.set(headingParts, { autoAlpha: 0, y: 10 });
    gsap.set(cards, { autoAlpha: 0, x: 72, y: -14, scale: 0.985, force3D: true });
    gsap.set(leftCurtains, { xPercent: 0, autoAlpha: 1, force3D: true });
    gsap.set(rightCurtains, { xPercent: 0, autoAlpha: 1, force3D: true });
    gsap.set(atmosphere, { autoAlpha: 0, xPercent: 9, y: 8, force3D: true });
    // Translate each complete SVG curve, not a short dash, so the sweep scales with the viewport.
    gsap.set(waves, { autoAlpha: 0, xPercent: 112 });

    let timeline: gsap.core.Timeline | null = null;
    let observer: IntersectionObserver | null = null;
    let hasPlayed = false;

    const playEntrance = () => {
      if (hasPlayed) return;
      hasPlayed = true;

      timeline = gsap.timeline({
        defaults: { ease: 'power2.out', overwrite: 'auto' },
        onComplete: () => {
          gsap.set([...headingParts, ...cards], {
            clearProps: 'opacity,visibility,transform,filter',
          });
        },
      });

      if (kicker) timeline.to(kicker, { autoAlpha: 1, y: 0, duration: 2.0 }, 0.08);
      if (titleParts.length) {
        timeline.to(titleParts, {
          autoAlpha: 1,
          y: 0,
          duration: 2.4,
          stagger: 0.3,
          ease: 'power2.out',
        }, 0.18);
      } else if (title) {
        timeline.to(title, { autoAlpha: 1, y: 0, duration: 2.4 }, 0.18);
      }
      if (description) {
        timeline.to(description, { autoAlpha: 1, y: 0, duration: 2.0 }, 0.5);
      }

      // Each entire curve travels from beyond the right edge to beyond the left edge.
      // Percent-based SVG transforms keep the sweep proportional on phones, tablets and desktops.
      const waveDuration = 0.92;
      const waveStagger = 0.04;
      const sharedEntranceAt = 0.62;
      const waveExitAt = sharedEntranceAt + waveDuration + (waves.length - 1) * waveStagger;
      const cardEntranceAt = waveExitAt + 0.035;

      timeline.to(atmosphere, {
        autoAlpha: 1,
        xPercent: -1.5,
        y: -3,
        duration: waveDuration,
        ease: 'power1.inOut',
      }, sharedEntranceAt);

      if (waves.length) {
        timeline.fromTo(waves,
          { autoAlpha: 0, xPercent: 112 },
          {
            autoAlpha: 1,
            xPercent: -112,
            duration: waveDuration,
            stagger: waveStagger,
            ease: 'power1.inOut',
          },
          sharedEntranceAt,
        );
      }

      if (cards.length) {
        timeline.fromTo(cards,
          {
            autoAlpha: 0,
            x: (index) => 72 + (index % 4) * 7,
            y: (index) => -18 + (index % 3) * 8,
            scale: 0.985,
          },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: waveDuration,
            stagger: { each: 0.055, from: 'start' },
            ease: 'power2.out',
            force3D: true,
          },
          cardEntranceAt,
        );
      }

      // Each category image is uncovered by two independent panels opening from its center.
      if (leftCurtains.length) {
        timeline.to(leftCurtains, {
          xPercent: -100,
          duration: 2.0,
          stagger: { each: 0.055, from: 'start' },
          ease: 'power3.inOut',
          force3D: true,
        }, cardEntranceAt + 0.08);
      }
      if (rightCurtains.length) {
        timeline.to(rightCurtains, {
          xPercent: 100,
          duration: 2.0,
          stagger: { each: 0.055, from: 'start' },
          ease: 'power3.inOut',
          force3D: true,
          onComplete: () => {
            gsap.set([...leftCurtains, ...rightCurtains], { autoAlpha: 0 });
          },
        }, cardEntranceAt + 0.08);
      }

      // A restrained drift keeps the layered light clouds alive after the reveal.
      if (!lowDataMode) {
        timeline.call(() => {
          gsap.to(atmosphere, {
            xPercent: -3.2,
            y: -8,
            duration: 5.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }, [], cardEntranceAt + 0.72);
      }

      // Compress the complete one-shot entrance to 30% of its former duration (70% faster),
      // while preserving the exact sequence, easing curves, stagger relationships and final layout.
      timeline.timeScale(10 / 3);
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

    return () => {
      observer?.disconnect();
      timeline?.kill();
      gsap.killTweensOf(atmosphere);
      gsap.killTweensOf(waves);
      gsap.killTweensOf([...leftCurtains, ...rightCurtains]);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden py-24 bg-[#050505]">
      <div
        ref={atmosphereRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1000 460"
          preserveAspectRatio="none"
          focusable="false"
        >
          <defs>
            <radialGradient id="maleka-cloud-pearl">
              <stop offset="0%" stopColor="#f5f8fb" stopOpacity="0.22" />
              <stop offset="48%" stopColor="#dce5eb" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#dce5eb" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="maleka-cloud-graphite">
              <stop offset="0%" stopColor="#87939d" stopOpacity="0.16" />
              <stop offset="56%" stopColor="#53616c" stopOpacity="0.07" />
              <stop offset="100%" stopColor="#202830" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="maleka-wave-silver" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" />
              <stop offset="34%" stopColor="#e8eef3" stopOpacity="0.72" />
              <stop offset="67%" stopColor="#aebbc5" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="maleka-wave-shadow" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#111820" stopOpacity="0.05" />
              <stop offset="48%" stopColor="#65717c" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#050607" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          <g>
            <ellipse cx="820" cy="106" rx="310" ry="116" fill="url(#maleka-cloud-pearl)" />
            <ellipse cx="330" cy="310" rx="390" ry="142" fill="url(#maleka-cloud-graphite)" />
            <ellipse cx="650" cy="390" rx="340" ry="105" fill="url(#maleka-cloud-pearl)" opacity="0.7" />
            <ellipse cx="115" cy="108" rx="250" ry="100" fill="url(#maleka-cloud-graphite)" opacity="0.8" />
          </g>

          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path data-atmosphere-wave d="M 1080 28 C 910 92, 1000 130, 760 154 S 470 78, 260 182 S 20 230, -90 268" stroke="url(#maleka-wave-silver)" strokeWidth="2.1" vectorEffect="non-scaling-stroke" />
            <path data-atmosphere-wave d="M 1090 112 C 880 40, 890 218, 650 206 S 420 150, 260 270 S 40 310, -80 350" stroke="#f4f7fa" strokeOpacity="0.38" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
            <path data-atmosphere-wave d="M 1080 210 C 900 288, 880 126, 690 278 S 390 360, 250 286 S 30 380, -90 410" stroke="#9eabb6" strokeOpacity="0.42" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <path data-atmosphere-wave d="M 1090 350 C 900 270, 910 410, 700 340 S 470 248, 300 390 S 70 430, -80 446" stroke="#687580" strokeOpacity="0.38" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
            <path data-atmosphere-wave d="M 1050 68 C 930 178, 820 18, 690 110 S 490 230, 330 138 S 110 192, -70 220" stroke="url(#maleka-wave-shadow)" strokeWidth="5.5" vectorEffect="non-scaling-stroke" />
            <path data-atmosphere-wave d="M 1080 270 C 930 176, 860 340, 650 250 S 430 316, 255 360 S 55 320, -80 390" stroke="#dbe3e9" strokeOpacity="0.2" strokeWidth="0.85" vectorEffect="non-scaling-stroke" />
            <path data-atmosphere-wave d="M 1080 420 C 930 355, 850 455, 660 380 S 430 430, 250 420 S 40 455, -80 460" stroke="#10161c" strokeOpacity="0.8" strokeWidth="8" vectorEffect="non-scaling-stroke" />
            <path data-atmosphere-wave d="M 1090 18 C 890 130, 880 76, 710 158 S 470 190, 300 90 S 75 110, -80 160" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="0.7" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>
      </div>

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
                className="category-card-image absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
              />

              <div className="maleka-category-card-overlay absolute inset-0 transition-opacity duration-300 group-hover:opacity-90" />

              <div aria-hidden="true" className="category-curtain-left pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 bg-[#111820]" />
              <div aria-hidden="true" className="category-curtain-right pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 bg-[#111820]" />

              <div className="maleka-photo-content absolute inset-0 z-20 flex flex-col justify-end p-4 md:p-6">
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
    </section>
  );
};

export default Categories;
