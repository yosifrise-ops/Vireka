import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Mail, MapPin, Briefcase, Users, Heart } from 'lucide-react';

const Careers = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    coverLetter: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would submit to a backend or email service
    toast.info('فرم درخواست در حال حاضر به سامانه دریافت رزومه متصل نیست؛ اطلاعات شما ارسال یا ذخیره نمی‌شود.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      position: '',
      experience: '',
      coverLetter: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openPositions = [
    {
      title: 'طراح ارشد زیورآلات',
      department: 'طراحی',
      location: 'دورکاری',
      type: 'تمام‌وقت',
      description: 'هدایت خلاقانه طراحی مجموعه‌های جدید، همکاری با سازندگان و تبدیل ایده‌های تازه به زیورآلات.',
    },
    {
      title: 'E-commerce Manager',
      department: 'بازاریابی',
      location: 'ترکیبی',
      type: 'تمام‌وقت',
      description: 'مدیریت فروش اینترنتی و کمپین‌های بازاریابی دیجیتال و بهبود تجربه خرید مشتریان.',
    },
    {
      title: 'کارشناس تجربه مشتری',
      department: 'پشتیبانی',
      location: 'دورکاری',
      type: 'تمام‌وقت',
      description: 'پاسخ‌گویی به مشتریان، پیگیری درخواست‌ها و بهبود کیفیت پشتیبانی در تمام مراحل خرید.',
    },
    {
      title: 'تولیدکننده محتوا',
      department: 'بازاریابی',
      location: 'دورکاری',
      type: 'قراردادی',
      description: 'تولید محتوای جذاب برای شبکه‌های اجتماعی، وبلاگ و معرفی مجموعه‌های زیورآلات.',
    },
    {
      title: 'هماهنگ‌کننده زنجیره تأمین',
      department: 'عملیات',
      location: 'حضوری',
      type: 'تمام‌وقت',
      description: 'مدیریت موجودی، هماهنگی با تأمین‌کنندگان و پیگیری ارسال به‌موقع محصولات.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-[#1a1a1a]/30" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">به تیم ملکا بپیوندید</h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">مسیر حرفه‌ای خود را در کنار ما بسازید</p>
        </div>
      </div>

      {/* چرا همکاری با ما؟ */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">چرا همکاری با ما؟</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <Card className="bg-white/5 border-purple-500/20 hover:border-purple-500/50 transition-all">
            <CardHeader>
              <Heart className="w-12 h-12 text-purple-500 mb-4" />
              <CardTitle className="text-white">تیمی علاقه‌مند و حرفه‌ای</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400">در کنار افرادی متخصص و علاقه‌مند فعالیت کنید که برای کیفیت کار و همکاری تیمی ارزش قائل‌اند.</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-pink-500/20 hover:border-pink-500/50 transition-all">
            <CardHeader>
              <Users className="w-12 h-12 text-pink-500 mb-4" />
              <CardTitle className="text-white">فرهنگ همکاری و احترام</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400">محیطی مبتنی بر احترام، تعامل سازنده و همکاری حرفه‌ای فراهم می‌کنیم.</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-purple-500/20 hover:border-purple-500/50 transition-all">
            <CardHeader>
              <Briefcase className="w-12 h-12 text-purple-500 mb-4" />
              <CardTitle className="text-white">فرصت‌های پیشرفت</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400">فرصت یادگیری و توسعه مهارت‌ها برای رشد حرفه‌ای و تجربه‌های تازه.</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-pink-500/20 hover:border-pink-500/50 transition-all">
            <CardHeader>
              <MapPin className="w-12 h-12 text-pink-500 mb-4" />
              <CardTitle className="text-white">همکاری منعطف</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-400">امکان همکاری دورکار یا ترکیبی، متناسب با شرایط هر موقعیت شغلی.</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* فرصت‌های همکاری */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">فرصت‌های همکاری</h2>
        <div className="grid gap-6">
          {openPositions.map((position, index) => (
            <Card key={index} className="bg-white/5 border-purple-500/20 hover:border-purple-500/50 transition-all">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <CardTitle className="text-white text-2xl">{position.title}</CardTitle>
                    <CardDescription className="text-gray-400 mt-2">{position.description}</CardDescription>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                      {position.department}
                    </span>
                    <span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm">
                      {position.type}
                    </span>
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                      {position.location}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={() => {
                    setFormData({ ...formData, position: position.title });
                    document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  ارسال درخواست همکاری
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* فرم درخواست همکاری */}
      <div id="application-form" className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">ارسال درخواست همکاری</h2>
          <Card className="bg-white/5 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white">فرم درخواست همکاری</CardTitle>
              <CardDescription className="text-gray-400">برای درخواست همکاری، فرم زیر را تکمیل کنید</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-white">نام و نام خانوادگی *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-white/5 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-white">رایانامه *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-white/5 border-purple-500/20 text-white"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone" className="text-white">شماره همراه</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-white/5 border-purple-500/20 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="position" className="text-white">عنوان موقعیت شغلی *</Label>
                    <Input
                      id="position"
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      required
                      className="bg-white/5 border-purple-500/20 text-white"
                      placeholder="عنوان موقعیت موردنظر را وارد کنید"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="experience" className="text-white">سابقه کار (به سال) *</Label>
                  <Input
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                    className="bg-white/5 border-purple-500/20 text-white"
                    placeholder="برای نمونه: ۳ سال"
                  />
                </div>

                <div>
                  <Label htmlFor="coverLetter" className="text-white">درباره خود و انگیزه همکاری *</Label>
                  <Textarea
                    id="coverLetter"
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="bg-white/5 border-purple-500/20 text-white"
                    placeholder="درباره تجربه و دلیل علاقه‌مندی خود به این همکاری بنویسید..."
                  />
                </div>

                <div>
                  <Label className="text-white">رزومه *</Label>
                  <Input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="bg-white/5 border-purple-500/20 text-white"
                  />
                  <p className="text-gray-400 text-sm mt-2">فرمت‌های مجاز: PDF، DOC و DOCX (حداکثر ۵ مگابایت)</p>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  ثبت درخواست همکاری
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Contact Section */}
      <div className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-black/20 to-[#1a1a1a]/20 border-[#333]/20">
          <CardContent className="p-8 text-center">
            <Mail className="w-12 h-12 text-purple-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">پرسشی دارید؟</h3>
            <p className="text-gray-300 mb-6">
              درباره فرصت‌های همکاری پرسشی دارید؟ از طریق بخش تماس با ما با مجموعه در ارتباط باشید.
            </p>
            <Button asChild className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
              <Link to="/contact">ارتباط با واحد همکاری</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Careers;