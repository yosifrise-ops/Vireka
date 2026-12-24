import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const sparklesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia();

    // Keep the full visual sequence for users who allow motion. When the OS
    // requests reduced motion, the hero remains visible without scroll or
    // perpetual sparkle animations. GSAP automatically re-evaluates this
    // query if the preference changes while the page is open.
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.set([titleRef.current, subtitleRef.current, ctaRef.current], {
          opacity: 0,
          y: 50,
        });
        gsap.set(imageRef.current, {
          opacity: 0,
          scale: 1.1,
        });

        const timeline = gsap.timeline({ delay: 0.3 });

        timeline
          .to(imageRef.current, {
            opacity: 1,
            scale: 1,
            duration: 1.5,
            ease: 'power2.out',
          })
          .to(titleRef.current, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
          }, '-=1')
          .to(subtitleRef.current, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
          }, '-=0.7')
          .to(ctaRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          }, '-=0.6');

        const sparkles = sparklesRef.current?.querySelectorAll('.sparkle');
        if (sparkles?.length) {
          sparkles.forEach((sparkle, index) => {
            gsap.to(sparkle, {
              opacity: gsap.utils.random(0.3, 1),
              scale: gsap.utils.random(0.5, 1.5),
              duration: gsap.utils.random(1, 2),
              repeat: -1,
              yoyo: true,
              delay: index * 0.2,
              ease: 'sine.inOut',
            });
          });
        }

        gsap.to(imageRef.current, {
          yPercent: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      }, heroRef);

      return () => ctx.revert();
    }, heroRef);

    return () => media.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="maleka-hero relative w-full max-w-full min-h-[100svh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        ref={imageRef}
        className="absolute inset-0 z-0"
      >
        <img
          src="/images/hero-bg.jpg"
          alt="زیورآلات نقره ملکا"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div className="maleka-hero-overlay-bottom absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/50 to-[#0a0a0a]" />
        <div className="maleka-hero-overlay-sides absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 via-transparent to-[#0a0a0a]/80" />
      </div>

      {/* Sparkles */}
      <div ref={sparklesRef} className="absolute inset-0 z-10 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <Sparkles
            key={i}
            className="sparkle absolute text-[#C5D0D9]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 16 + 8}px`,
              height: `${Math.random() * 16 + 8}px`,
              opacity: 0
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 section-padding w-full max-w-5xl mx-auto text-center pt-24 pb-20 sm:pt-28">
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#C5D0D9]/10 border border-[#C5D0D9]/30 rounded-full text-[#C5D0D9] text-sm uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            گالری نقره ملکا | بیرجند
          </span>
        </div>

        <h1
          ref={titleRef}
          className="w-full text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-[1.35] break-words"
        >
          <span className="text-white">زیبایی ماندگار</span>
          <br />
          <span className="brand-font gold-gradient">نقره ملکا</span>
        </h1>

        <p
          ref={subtitleRef}
          className="w-full max-w-2xl mx-auto px-1 text-base sm:text-xl text-white/80 mb-8 sm:mb-10 leading-[2] break-words"
        >
          دنیای زیورآلات نقره ۹۲۵ و آبکاری رادیوم؛ از طراحی‌های ظریف روزمره تا انتخاب‌های خاص و ماندگار. اصالت نقره، کیفیت ساخت و زیبایی را در کنار هم تجربه کنید.
        </p>

        <div ref={ctaRef} className="w-full flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
          <Link
            to="/collections"
            className="maleka-hero-shop-cta group w-full sm:w-auto flex items-center justify-center gap-3 px-6 sm:px-8 py-4 gold-button text-black font-semibold rounded-lg text-base sm:text-lg"
          >
            مشاهده زیورآلات
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/collections"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 sm:px-8 py-4 border border-[#C5D0D9] text-[#C5D0D9] hover:bg-[#C5D0D9]/10 rounded-lg transition-all font-semibold text-base sm:text-lg"
          >
            <Sparkles className="w-5 h-5" />
            شمش و ساچمه نقره
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-[#C5D0D9]/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-[#C5D0D9] rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
