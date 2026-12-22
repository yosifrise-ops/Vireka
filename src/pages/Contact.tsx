import { useState } from 'react';
import { Mail, تلفن تماس, Clock, Send, Check, پیامCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';

const تماس با = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Save to Supabase
      const { error } = await supabase
        .from('contact_submissions')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            subject: formData.subject,
            message: formData.message
          }
        ]);

      if (error) {
        console.error('Error saving contact form:', error);
        alert('ارسال پیام انجام نشد. لطفاً دوباره تلاش کنید.');
        setIsLoading(false);
        return;
      }

      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error('Error:', error);
      alert('خطایی رخ داد. لطفاً دوباره تلاش کنید.');
    } finally {
      setIsLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: تلفن تماس,
      title: 'تلفن تماس',
      details: ['۰۹۱۵۷۳۴۲۵۹۸'],
      action: 'tel:+989157342598'
    },
    {
      icon: Mail,
      title: 'نشانی فروشگاه',
      details: ['بیرجند، خیابان ۱۵ خرداد'],
      action: 'https://malekasilver.ir/'
    },
    {
      icon: Clock,
      title: 'ساعات کاری',
      details: ['برای اطلاع از ساعات پاسخ‌گویی تماس بگیرید'],
      action: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 pb-20">
      {/* Hero */}
      <div className="section-padding mb-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[#D4AF37] text-sm uppercase tracking-wider mb-4 block">
            ارتباط با نقره ملکا
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-['Playfair_Display']">
            تماس با <span className="gold-gradient">ما</span>
          </h1>
          <p className="text-white/60">
            برای دریافت راهنمایی درباره زیورآلات، شمش و ساچمه نقره با فروشگاه ملکا تماس بگیرید.
          </p>
        </div>
      </div>

      {/* تماس با Info Cards */}
      <div className="section-padding mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {contactInfo.map((info, index) => (
            <a
              key={index}
              href={info.action}
              className="luxury-card p-6 group hover:border-[#D4AF37] transition-colors text-center"
            >
              <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-4 mx-auto group-hover:bg-[#D4AF37]/20 transition-colors">
                <info.icon className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-3">{info.title}</h3>
              {info.details.map((detail, i) => (
                <p key={i} className="text-white/60 text-sm">{detail}</p>
              ))}
            </a>
          ))}
        </div>
      </div>

      {/* تماس با Form */}
      <div className="section-padding">
        <div className="max-w-2xl mx-auto">
          <div className="luxury-card p-8">
            <h2 className="text-2xl font-bold text-white mb-6 font-['Playfair_Display'] text-center">
              ارسال <span className="gold-gradient">پیام</span>
            </h2>

            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Check className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-white font-semibold text-xl mb-2">پیام Sent!</h3>
                <p className="text-white/60">در صورت نیاز با شما تماس خواهیم گرفت.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/70 text-sm mb-2 block">نام شما</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="نام خود را وارد کنید"
                      className="w-full px-4 py-3 bg-[#050505] border border-[#2a2a2a] rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37]"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-white/70 text-sm mb-2 block">نشانی فروشگاه Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 bg-[#050505] border border-[#2a2a2a] rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/70 text-sm mb-2 block">تلفن تماس Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="۰۹۱۲۱۲۳۴۵۶۷"
                      className="w-full px-4 py-3 bg-[#050505] border border-[#2a2a2a] rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="text-white/70 text-sm mb-2 block">موضوع پیام</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 bg-[#050505] border border-[#2a2a2a] rounded-lg text-white focus:outline-none focus:border-[#D4AF37]"
                      required
                    >
                      <option value="">موضوع پیام را انتخاب کنید</option>
                      <option value="general">پرسش عمومی</option>
                      <option value="order">پیگیری سفارش</option>
                      <option value="custom">پرسش درباره محصول</option>
                      <option value="support">راهنمایی خرید</option>
                      <option value="feedback">پیشنهاد و انتقاد</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-white/70 text-sm mb-2 block">Your پیام</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="پیام خود را بنویسید"
                    rows={5}
                    className="w-full px-4 py-3 bg-[#050505] border border-[#2a2a2a] rounded-lg text-white placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37] resize-none"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 gold-button text-black font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5 mr-2" />
                  {isLoading ? 'در حال ارسال...' : 'Send پیام'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="section-padding mt-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white font-['Playfair_Display']">
            پرسش‌های <span className="gold-gradient">متداول</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[
            {
              q: 'چطور درباره شرایط بازگشت کالا اطلاعات بگیرم؟',
              a: 'برای اطلاع از شرایط بازگشت کالا با فروشگاه تماس بگیرید.'
            },
            {
              q: 'چطور درباره مدل‌های موجود سؤال کنم؟',
              a: 'برای دریافت اطلاعات مدل‌ها و موجودی، با پشتیبانی فروشگاه در تماس باشید.'
            },
            {
              q: 'هزینه و روش ارسال سفارش چگونه است؟',
              a: 'جزئیات ارسال هنگام ثبت سفارش یا از طریق تماس با فروشگاه قابل پیگیری است.'
            },
            {
              q: 'عیار محصولات نقره ملکا چیست؟',
              a: 'در معرفی محصولات، زیورآلات نقره ۹۲۵، ساچمه نقره ۹۹۵ و شمش نقره ۹۹۹٫۹ درج شده‌اند.'
            }
          ].map((faq, index) => (
            <div key={index} className="luxury-card p-6">
              <h4 className="text-white font-semibold mb-2">{faq.q}</h4>
              <p className="text-white/60 text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Bot Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="w-14 h-14 rounded-full bg-[#D4AF37] text-black flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
          <پیامCircle className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default Contact;
