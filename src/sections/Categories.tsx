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

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.category-card', grid);
      const images = cards
        .map((card) => card.querySelector<HTMLElement>('.category-card-image'))
        .filter((image): image is HTMLElement => image !== null);
      const headingItems = Array.from(heading.querySelectorAll<HTMLElement>('.maleka-category-heading-kicker, h2, p'));
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          toggleActions: 'play none none reverse',
          invalidateOnRefresh: true,
        },
      });

      // Reveal the section heading first, then bring in the category cards and
      // their photographs as a coordinated, staggered entrance sequence.
      timeline.fromTo(
        headingItems,
        { autoAlpha: 0, y: reduceMotion ? 8 : 24, filter: reduceMotion ? 'none' : 'blur(5px)' },
        {
          autoAlpha: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: reduceMotion ? 0.28 : 0.62,
          stagger: 0.09,
          clearProps: 'transform,filter,opacity,visibility',
        },
        0,
      );

      timeline.fromTo(
        cards,
        { autoAlpha: 0, y: reduceMotion ? 12 : 54, scale: reduceMotion ? 1 : 0.965 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: reduceMotion ? 0.38 : 0.82,
          stagger: reduceMotion ? 0.045 : 0.13,
          // GSAP writes transforms inline. Remove them at the end so the
          // persistent CSS hover/focus interaction can take over cleanly.
          clearProps: 'transform,opacity,visibility',
        },
        0.16,
      );

      timeline.fromTo(
        images,
        { scale: reduceMotion ? 1.04 : 1.16, filter: reduceMotion ? 'brightness(.94)' : 'brightness(.72)' },
        {
          scale: 1.045,
          filter: 'brightness(1)',
          duration: reduceMotion ? 0.42 : 1.35,
          stagger: reduceMotion ? 0.045 : 0.13,
          ease: 'power2.out',
          // Clear GSAP's inline transform/filter or CSS hover styles cannot win.
          clearProps: 'transform,filter',
        },
        0.16,
      );
    }, section);

    // Recalculate trigger positions after lazy-loaded category photography settles.
    const imageElements = Array.from(grid.querySelectorAll('img'));
    const refresh = () => ScrollTrigger.refresh();
    imageElements.forEach((image) => {
      if (image.complete) return;
      image.addEventListener('load', refresh, { once: true });
      image.addEventListener('error', refresh, { once: true });
    });
    requestAnimationFrame(refresh);

    return () => {
      imageElements.forEach((image) => {
        image.removeEventListener('load', refresh);
        image.removeEventListener('error', refresh);
      });
      ctx.revert();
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
