import { Link } from 'react-router-dom';
import { Crown, Instagram, Facebook, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().toLocaleDateString('fa-IR-u-ca-persian', { year: 'numeric' });

  const footerLinks = {
    shop: [
      { name: 'گردنبند و مدال', path: '/necklaces' },
      { name: 'گوشواره و پیرسینگ', path: '/earrings' },
      { name: 'انگشتر نقره', path: '/rings' },
      { name: 'دستبند و پابند', path: '/bracelets' },
      { name: 'حلقه و ست ازدواج', path: '/bridal-sets' },
    ],
    company: [
      { name: 'درباره ما', path: '/about' },
      { name: 'همکاری با ما', path: '/careers' },
      { name: 'اخبار', path: '/press' },
      { name: 'مجله نقره ملکا', path: '/magazine' },
      { name: 'تماس با ما', path: '/contact' },
    ],
    support: [
      { name: 'پرسش‌های متداول', path: '/faqs' },
      { name: 'ارسال سفارش', path: '/shipping' },
      { name: 'شرایط بازگشت', path: '/returns' },
      { name: 'راهنمای سایز', path: '/size-guide' },
      { name: 'نگهداری نقره', path: '/care-guide' },
    ],
  };

  return (
    <footer className="bg-[#050505] border-t border-[#1a1a1a]">
      {/* Newsletter Section */}
      <div className="section-padding py-16 border-b border-[#1a1a1a]">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 brand-font">
            <span className="gold-gradient">به خانواده نقره <span className="maleka-wordmark">ملکا</span> بپیوندید</span>
          </h3>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">
            از نرخ روز نقره، شمش و جدیدترین مدل‌های زیورآلات باخبر شوید.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="نشانی ایمیل شما"
              className="flex-1 px-6 py-3 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
            <button className="px-8 py-3 gold-button text-black font-semibold rounded-lg">
              ثبت عضویت
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="section-padding py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="col-span-1 sm:col-span-2 md:col-span-3 xl:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Crown className="w-8 h-8 text-[#D4AF37]" />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-wider gold-gradient font-['Playfair_Display']">
                  نقره ملکا
                </span>
                <span className="text-[10px] tracking-[0.3em] text-[#D4AF37]/70 uppercase">
                  نقره ملکا
                </span>
              </div>
            </Link>
            <p className="text-white/60 text-sm mb-6 max-w-xs">
              زیورآلات نقره ۹۲۵ و آبکاری رادیوم، ساچمه نقره ۹۹۵ و شمش نقره ۹۹۹.۹ اماراتی و ترکیه‌ای در وزن‌های ۵۰ تا ۱۰۰۰ گرم.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center text-white/60 hover:bg-[#D4AF37] hover:text-black transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* فروشگاه Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">فروشگاه</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/60 hover:text-[#D4AF37] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ملکا Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">ملکا</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/60 hover:text-[#D4AF37] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* راهنمای خرید Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">راهنمای خرید</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/60 hover:text-[#D4AF37] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">تماس با ما</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <a href="tel:+989157342598" className="text-white/60 hover:text-[#D4AF37] transition-colors text-sm">
                  ۰۹۱۵۷۳۴۲۵۹۸
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <a href="https://maps.google.com/?q=15+Khordad+Street+Birjand" className="text-white/60 hover:text-[#D4AF37] transition-colors text-sm">
                  malekasilver.ir
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1a1a1a]">
        <div className="section-padding py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-right">
            <p className="text-white/40 text-sm">
              &copy; {currentYear} نقره ملکا. تمامی حقوق محفوظ است.
            </p>
            <div className="flex gap-6">
              <Link to="#" className="text-white/40 hover:text-[#D4AF37] transition-colors text-sm">
                حریم خصوصی
              </Link>
              <Link to="#" className="text-white/40 hover:text-[#D4AF37] transition-colors text-sm">
                شرایط استفاده
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-[#1a1a1a] px-4 py-4 text-center text-xs sm:text-sm text-white/50">طراحی و توسعه وب‌سایت: <span className="text-[#D4AF37]">امیرعلی شجاع</span></div>
    </footer>
  );
};

export default Footer;
