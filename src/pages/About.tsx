import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Gem, Crown, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-content',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { icon: Gem, value: '۹۲۵', label: 'عیار زیورآلات نقره' },
    { icon: Award, value: '۹۹۵', label: 'عیار ساچمه نقره' },
    { icon: Crown, value: '۹۹۹٫۹', label: 'عیار شمش نقره' },
    { icon: Heart, value: 'بیرجند', label: 'نشانی فروشگاه ملکا' }
  ];

  const values = [
    { icon: Gem, title: 'اصالت نقره', description: 'تمرکز بر عرضه زیورآلات نقره ۹۲۵، ساچمه نقره ۹۹۵ و شمش نقره با عیارهای اعلام‌شده.' },
    { icon: Heart, title: 'انتخاب آگاهانه', description: 'ارائه گروه‌های متنوع زیورآلات برای انتخاب متناسب با سلیقه و نیاز شما.' },
    { icon: Crown, title: 'زیبایی ماندگار', description: 'ترکیب طراحی زیبا با توجه به کیفیت ساخت و جزئیات محصولات.' },
    { icon: Award, title: 'همراهی با مشتری', description: 'پاسخ‌گویی و راهنمایی برای انتخاب و خرید محصولات نقره.' }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-20" ref={sectionRef}>
      {/* Hero */}
      <div className="maleka-photo-hero relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/jewelry-5.jpg"
            alt="درباره نقره ملکا"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-[#0a0a0a]/60 to-[#0a0a0a]" />
        </div>
        <div className="maleka-photo-content relative z-10 text-center section-padding">
          <span className="text-[#D4AF37] text-sm uppercase tracking-wider mb-4 block">
            داستان نقره ملکا
          </span>
          <h1 className="text-5xl md:text-6xl font-bold font-['Playfair_Display'] mb-6">
            <span className="text-white">زیبایی </span>
            <span className="gold-gradient">ماندگار</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            نقره ملکا در بیرجند، عرضه‌کننده زیورآلات نقره ۹۲۵، ساچمه نقره ۹۹۵ و شمش نقره ۹۹۹٫۹ است.
          </p>
        </div>
      </div>

      <div className="section-padding">
        {/* Story Section */}
        <div className="about-content grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-['Playfair_Display']">
              دنیای <span className="gold-gradient">نقره ملکا</span>
            </h2>
            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>
                نقره ملکا با تمرکز بر زیورآلات نقره ۹۲۵ و آبکاری رادیوم، در کنار عرضه ساچمه و شمش نقره، انتخاب‌هایی متنوع برای علاقه‌مندان به نقره فراهم می‌کند.
              </p>
              <p>
                در مجموعه ملکا می‌توانید گروه‌های مختلف زیورآلات از جمله انگشتر، حلقه، دستبند، پابند، گردنبند، مدال، گوشواره و نیم‌ست را بررسی کنید.
              </p>
              <p>
                همچنین ساچمه نقره ۹۹۵ و شمش نقره ۹۹۹٫۹ در وزن‌های متنوع در دسته محصولات فروشگاه معرفی شده‌اند.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="/images/jewelry-7.jpg"
              alt="زیورآلات نقره ملکا"
              className="rounded-lg shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-[#D4AF37] rounded-lg" />
          </div>
        </div>

        {/* Stats */}
        <div className="about-content grid grid-cols-2 md:grid-cols-4 gap-6 py-16 border-y border-[#1a1a1a]">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <stat.icon className="w-8 h-8 text-[#D4AF37] mx-auto mb-4" />
              <div className="text-3xl md:text-4xl font-bold gold-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-white/60 text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* ملکا */}
        <div className="about-content py-20">
          <div className="text-center mb-16">
            <span className="text-[#D4AF37] text-sm uppercase tracking-wider mb-4 block">
              ارزش‌های نقره ملکا
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-['Playfair_Display']">
              ارزش‌های <span className="gold-gradient">ملکا</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="luxury-card p-6 text-center group hover:border-[#D4AF37] transition-colors">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#D4AF37]/10 flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-colors">
                  <value.icon className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-3">{value.title}</h3>
                <p className="text-white/60 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="about-content py-16 border-t border-[#1a1a1a]">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white font-['Playfair_Display']">
              محصولات <span className="gold-gradient">ماندگار</span>
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            {['زیورآلات نقره ۹۲۵', 'ساچمه نقره ۹۹۵', 'شمش نقره ۹۹۹٫۹', 'آبکاری رادیوم'].map((cert, index) => (
              <div key={index} className="flex items-center gap-3 px-6 py-3 bg-[#050505] rounded-lg border border-[#1a1a1a]">
                <Award className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-white/80 text-sm">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
