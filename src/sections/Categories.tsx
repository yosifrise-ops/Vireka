import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

const Categories = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = cardsRef.current;
    const heading = headingRef.current;
    if (!section || !grid || !heading) return;

    const cards = gsap.utils.toArray<HTMLElement>('.category-card', grid);
    const kicker = heading.querySelector<HTMLElement>('.maleka-category-heading-kicker');
    const title = heading.querySelector<HTMLElement>('h2');
    const description = heading.querySelector<HTMLElement>('p');
    const headingItems = [kicker, title, description].filter(
      (item): item is HTMLElement => item !== null,
    );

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
        // A cinematic "silver reveal": typography unfolds in distinct layers,
        // then the category tiles open from the center outward like shutters.
        // Only entrance properties are animated; image and hover interactions
        // are deliberately left to their existing CSS behavior.
        const timeline = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            toggleActions: 'play none none none',
            once: true,
            invalidateOnRefresh: true,
          },
        });

        if (kicker) {
          timeline.fromTo(
            kicker,
            { autoAlpha: 0, x: 34, clipPath: 'inset(0 0 0 100%)' },
            {
              autoAlpha: 1,
              x: 0,
              clipPath: 'inset(0 0 0 0)',
              duration: 0.8,
              clearProps: 'transform,clipPath,opacity,visibility',
            },
            0,
          );
        }

        if (title) {
          timeline.fromTo(
            title,
            {
              autoAlpha: 0,
              y: 26,
              rotateX: 16,
              transformPerspective: 900,
              clipPath: 'inset(0 0 100% 0)',
              filter: 'blur(7px)',
            },
            {
              autoAlpha: 1,
              y: 0,
              rotateX: 0,
              clipPath: 'inset(0 0 0 0)',
              filter: 'blur(0px)',
              duration: 1.05,
              ease: 'power4.out',
              clearProps: 'transform,transformPerspective,clipPath,filter,opacity,visibility',
            },
            0.12,
          );
        }

        if (description) {
          timeline.fromTo(
            description,
            { autoAlpha: 0, y: 18, filter: 'blur(5px)' },
            {
              autoAlpha: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.82,
              clearProps: 'transform,filter,opacity,visibility',
            },
            0.34,
          );
        }

        if (cards.length) {
          timeline.fromTo(
            cards,
            {
              autoAlpha: 0,
              y: 24,
              rotateX: 7,
              transformPerspective: 1000,
              clipPath: 'inset(0 0 100% 0 round 8px)',
            },
            {
              autoAlpha: 1,
              y: 0,
              rotateX: 0,
              clipPath: 'inset(0 0 0 0 round 8px)',
              duration: 1.05,
              stagger: { each: 0.105, from: 'center' },
              ease: 'power3.out',
              clearProps: 'transform,transformPerspective,clipPath,opacity,visibility',
            },
            0.48,
          );
        }
      }, section);

      scheduleRefresh();
      return () => ctx.revert();
    }, section);

    // Reduced-motion users receive the complete, immediately visible section.
    media.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set([...headingItems, ...cards], { clearProps: 'all' });
    }, section);

    scheduleRefresh();

    return () => {
      media.revert();
      if (refreshFrame !== null) window.cancelAnimationFrame(refreshFrame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-[#050505]">
      <div className="section-padding">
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
    </section>
  );
};

export default Categories;
