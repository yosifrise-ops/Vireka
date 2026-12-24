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
    const images = cards
      .map((card) => card.querySelector<HTMLElement>('.category-card-image'))
      .filter((image): image is HTMLElement => image !== null);
    const headingItems = Array.from(heading.querySelectorAll<HTMLElement>('.maleka-category-heading-kicker, h2, p'));
    const imageElements = Array.from(grid.querySelectorAll('img'));
    let refreshFrame: number | null = null;

    const scheduleRefresh = () => {
      if (refreshFrame !== null) window.cancelAnimationFrame(refreshFrame);
      refreshFrame = window.requestAnimationFrame(() => {
        refreshFrame = null;
        ScrollTrigger.refresh();
      });
    };

    imageElements.forEach((image) => {
      if (image.complete) return;
      image.addEventListener('load', scheduleRefresh, { once: true });
      image.addEventListener('error', scheduleRefresh, { once: true });
    });

    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const timeline = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none',
            once: true,
            invalidateOnRefresh: true,
          },
        });

        // Keep the entrance calm and continuous: shorter travel, softer scale,
        // restrained stagger, and no reverse flicker around the trigger point.
        timeline.fromTo(
          headingItems,
          { autoAlpha: 0, y: 14, filter: 'blur(2px)' },
          {
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.78,
            stagger: 0.07,
            clearProps: 'transform,filter,opacity,visibility',
          },
          0,
        );

        timeline.fromTo(
          cards,
          { autoAlpha: 0, y: 28, scale: 0.985 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.96,
            stagger: 0.085,
            clearProps: 'transform,opacity,visibility',
          },
          0.16,
        );

        timeline.fromTo(
          images,
          { scale: 1.09, filter: 'brightness(.88)' },
          {
            scale: 1.025,
            filter: 'brightness(1)',
            duration: 1.5,
            stagger: 0.085,
            ease: 'power2.out',
            clearProps: 'transform,filter',
          },
          0.16,
        );
      }, section);

      scheduleRefresh();
      return () => ctx.revert();
    }, section);

    // In reduced-motion mode no GSAP entrance or scrub animation is created;
    // all content stays immediately visible. MatchMedia handles live changes.
    media.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set([...headingItems, ...cards, ...images], { clearProps: 'all' });
    }, section);

    scheduleRefresh();

    return () => {
      media.revert();
      imageElements.forEach((image) => {
        image.removeEventListener('load', scheduleRefresh);
        image.removeEventListener('error', scheduleRefresh);
      });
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
