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
    const titleParts = title ? Array.from(title.children) as HTMLElement[] : [];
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
        // Minimal "silver pulse" entrance: short opacity/position transitions,
        // a restrained title cadence and a compact card stagger. No clipping,
        // filters, 3D, layout changes, or image/hover interaction animations.
        const timeline = gsap.timeline({
          defaults: { ease: 'power2.out', overwrite: 'auto' },
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            toggleActions: 'play none none none',
            once: true,
            invalidateOnRefresh: true,
          },
        });

        if (kicker) {
          timeline.fromTo(
            kicker,
            { autoAlpha: 0, y: 7 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.48,
              clearProps: 'transform,opacity,visibility',
            },
            0,
          );
        }

        if (titleParts.length) {
          timeline.fromTo(
            titleParts,
            { autoAlpha: 0, y: 11 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.62,
              stagger: 0.11,
              ease: 'power2.out',
              clearProps: 'transform,opacity,visibility',
            },
            0.06,
          );
        } else if (title) {
          timeline.fromTo(
            title,
            { autoAlpha: 0, y: 10 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.62,
              clearProps: 'transform,opacity,visibility',
            },
            0.06,
          );
        }

        if (description) {
          timeline.fromTo(
            description,
            { autoAlpha: 0, y: 8 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.52,
              clearProps: 'transform,opacity,visibility',
            },
            0.18,
          );
        }

        if (cards.length) {
          timeline.fromTo(
            cards,
            { autoAlpha: 0, y: 10, scale: 0.992 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.62,
              stagger: { each: 0.055, from: 'center' },
              ease: 'power2.out',
              clearProps: 'transform,opacity,visibility',
            },
            0.3,
          );
        }
      }, section);

      scheduleRefresh();
      return () => ctx.revert();
    }, section);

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
