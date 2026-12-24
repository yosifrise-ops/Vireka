import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

const Categories = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = cardsRef.current;
    if (!section || !grid) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.category-card', grid);
      const images = cards
        .map((card) => card.querySelector<HTMLElement>('.category-card-image'))
        .filter((image): image is HTMLElement => image !== null);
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

      // The original staggered card entrance, paired with a separate cinematic
      // image reveal so the photographs themselves visibly animate as well.
      timeline.fromTo(
        cards,
        { autoAlpha: 0, y: reduceMotion ? 12 : 54, scale: reduceMotion ? 1 : 0.965 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: reduceMotion ? 0.38 : 0.82,
          stagger: reduceMotion ? 0.045 : 0.13,
          clearProps: 'opacity,visibility',
        },
        0,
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
        },
        0,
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
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] text-sm uppercase tracking-wider mb-4 block">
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
                  <h3 className="text-white font-semibold group-hover:font-bold group-focus-visible:font-bold text-lg md:text-xl mb-1 transition-[font-weight] duration-300">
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
