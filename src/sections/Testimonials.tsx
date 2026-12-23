import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: 'نازنین رضایی',
    role: 'مشتری خرید مراسم',
    text: 'این زیورآلات برای مراسم من انتخابی چشم‌نواز بود. طراحی ظریف و جزئیات ساخت، جلوه زیبایی داشت.'
  },
  {
    id: 2,
    name: 'امیرحسین محمدی',
    role: 'مشتری همیشگی',
    text: 'ظرافت طراحی و کیفیت ساخت محصولات در کنار بسته‌بندی دقیق، تجربه‌ای دلپذیر و ارزشمند ایجاد می‌کند. این مجموعه برای کسانی که به جزئیات اهمیت می‌دهند انتخابی چشم‌نواز است.'
  },
  {
    id: 3,
    name: 'سارا کریمی',
    role: 'خریدار تازه',
    text: 'جزئیات طراحی محصولات بسیار ظریف است. ظاهر محصول از نزدیک هم زیبا و چشمگیر بود.'
  }
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const content = section.querySelector('.testimonial-content');
    if (!content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(content,
        { autoAlpha: 0, y: 38, scale: .985 },
        {
          autoAlpha: 1, y: 0, scale: 1,
          duration: .85, ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
            invalidateOnRefresh: true,
          },
        }
      );
    }, section);
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { window.cancelAnimationFrame(frame); ctx.revert(); };
  }, []);

  const nextTestimonial = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section ref={sectionRef} className="maleka-testimonials py-24 relative overflow-hidden">
      <div className="maleka-testimonials-glow absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-[150px]" />
      </div>

      <div className="section-padding relative z-10">
        <div className="text-center mb-16">
          <span className="maleka-testimonials-eyebrow text-sm uppercase tracking-wider mb-4 block">
            روایت مشتریان
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-['Playfair_Display']">
            <span className="maleka-testimonials-title">نظر </span>
            <span className="gold-gradient">مشتریان ملکا</span>
          </h2>
        </div>

        <div className="testimonial-content max-w-4xl mx-auto">
          <div className="luxury-card maleka-testimonial-card p-8 md:p-12 relative">
            <Quote className="maleka-testimonial-quote absolute top-8 left-8 w-16 h-16" />
            <div className="relative z-10">
              <div className="flex justify-center gap-1 mb-8" aria-label="امتیاز پنج از پنج">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="maleka-testimonial-star w-6 h-6" />
                ))}
              </div>

              <p className="maleka-testimonial-copy text-lg md:text-xl text-center leading-relaxed mb-10 italic" aria-live="polite">
                «{testimonials[currentIndex].text}»
              </p>

              <div className="flex flex-col items-center">
                <div className="maleka-testimonial-avatar w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center">
                  <span className="font-bold text-xl">
                    {testimonials[currentIndex].name[0]}
                  </span>
                </div>
                <h4 className="maleka-testimonial-name font-semibold text-lg">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="maleka-testimonial-role text-sm">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </div>

            <div className="flex justify-center items-center gap-4 mt-10" dir="ltr">
              <button
                type="button"
                onClick={prevTestimonial}
                aria-label="نظر قبلی"
                className="maleka-testimonial-arrow w-12 h-12 rounded-full flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2" aria-label="انتخاب نظر مشتری">
                {testimonials.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`نمایش نظر شماره ${index + 1}`}
                    aria-current={index === currentIndex ? 'true' : undefined}
                    className={`maleka-testimonial-dot h-2 rounded-full ${index === currentIndex ? 'is-active w-8' : 'w-2'}`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="نظر بعدی"
                className="maleka-testimonial-arrow w-12 h-12 rounded-full flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
