import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Newspaper, Mail, Download, Calendar, ExternalLink } from 'lucide-react';

const Press = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    publication: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    toast.info('فرم روابط عمومی هنوز به سامانه دریافت پیام متصل نیست؛ اطلاعات شما ارسال یا ذخیره نمی‌شود. لطفاً از صفحه تماس با ما استفاده کنید.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const pressReleases: Array<{title:string;date:string;publication:string;excerpt:string;link:string}> = [];
  const mediaCoverage: Array<{title:string;publication:string;date:string;type:string;image:string;link:string}> = [];

  const brandAssets = [
    {
      title: 'راهنمای هویت بصری',
      description: 'راهنمای رسمی هویت بصری برند، شامل کاربرد نشان، رنگ‌ها و تایپوگرافی.',
      type: 'در حال آماده‌سازی',
      size: 'به‌زودی',
    },
    {
      title: 'بسته رسانه‌ای',
      description: 'معرفی مجموعه، اطلاعات تیم و جزئیات محصولات.',
      type: 'در حال آماده‌سازی',
      size: 'به‌زودی',
    },
    {
      title: 'تصاویر محصولات',
      description: 'تصاویر باکیفیت محصولات برای استفاده رسانه‌ای.',
      type: 'در حال آماده‌سازی',
      size: 'به‌زودی',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-[#1a1a1a]/30" />
        <div className="relative z-10 text-center px-4">
          <Newspaper className="w-16 h-16 text-purple-500 mx-auto mb-4" />
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">اتاق خبر ملکا</h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">اخبار، رسانه و منابع معرفی برند</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button onClick={() => { window.location.href = '/contact'; }} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
              درخواست بسته رسانه‌ای
            </Button>
            <Button variant="outline" onClick={() => { window.location.href = '/contact'; }} className="border-purple-500 text-purple-300 hover:bg-purple-500/10">
              ارتباط با روابط عمومی
            </Button>
          </div>
        </div>
      </div>

      {/* اطلاعیه‌ها */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">اطلاعیه‌ها</h2>
        <div className="grid gap-6">
          {pressReleases.length === 0 && <p className="text-center text-gray-400">هنوز اطلاعیه رسمی برای انتشار ثبت نشده است.</p>}
          {pressReleases.map((release, index) => (
            <Card key={index} className="bg-white/5 border-purple-500/20 hover:border-purple-500/50 transition-all">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-white text-2xl mb-2">{release.title}</CardTitle>
                    <CardDescription className="text-gray-400 mb-4">{release.excerpt}</CardDescription>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {release.date}
                      </span>
                      <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded">
                        {release.publication}
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" disabled className="border-purple-500 text-purple-300 hover:bg-purple-500/10">
                    مشاهده جزئیات
                  </Button>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      {/* بازتاب رسانه‌ای */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">بازتاب رسانه‌ای</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {mediaCoverage.length === 0 && <p className="md:col-span-3 text-center text-gray-400">هنوز بازتاب رسانه‌ای تأییدشده‌ای برای نمایش ثبت نشده است.</p>}
          {mediaCoverage.map((coverage, index) => (
            <Card key={index} className="bg-white/5 border-pink-500/20 hover:border-pink-500/50 transition-all overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-black/20 to-[#1a1a1a]/20 flex items-center justify-center">
                <Newspaper className="w-16 h-16 text-purple-500/50" />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-1 bg-pink-500/20 text-pink-300 rounded text-xs">
                    {coverage.type}
                  </span>
                  <span className="text-gray-500 text-sm">{coverage.date}</span>
                </div>
                <CardTitle className="text-white text-lg mb-1">{coverage.title}</CardTitle>
                <CardDescription className="text-purple-300">{coverage.publication}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" disabled className="w-full border-pink-500 text-pink-300 hover:bg-pink-500/10">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  مشاهده مطلب
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* منابع هویت بصری برند */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">منابع هویت بصری برند</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {brandAssets.map((asset, index) => (
            <Card key={index} className="bg-white/5 border-purple-500/20 hover:border-purple-500/50 transition-all">
              <CardHeader>
                <CardTitle className="text-white">{asset.title}</CardTitle>
                <CardDescription className="text-gray-400">{asset.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">{asset.type}</span>
                  <span className="text-sm text-gray-500">{asset.size}</span>
                </div>
                <Button disabled className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  <Download className="w-4 h-4 mr-2" />
                  به‌زودی
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Press Contact Form */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">ارتباط با روابط عمومی</h2>
          <Card className="bg-white/5 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white">ارتباط با تیم روابط عمومی</CardTitle>
              <CardDescription className="text-gray-400">
                برای درخواست‌های رسانه‌ای، مصاحبه یا پیشنهاد همکاری، پیام خود را ثبت کنید.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-white text-sm font-medium mb-2 block">نام و نام خانوادگی *</label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-white/5 border-purple-500/20 text-white"
                    placeholder="نام شما"
                  />
                </div>

                <div>
                  <label className="text-white text-sm font-medium mb-2 block">نشانی ایمیل *</label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-white/5 border-purple-500/20 text-white"
                    placeholder="name@example.com"
                  />
                </div>

                <div>
                  <label className="text-white text-sm font-medium mb-2 block">نام رسانه یا نشریه *</label>
                  <Input
                    name="publication"
                    value={formData.publication}
                    onChange={handleChange}
                    required
                    className="bg-white/5 border-purple-500/20 text-white"
                    placeholder="نام رسانه یا نشریه"
                  />
                </div>

                <div>
                  <label className="text-white text-sm font-medium mb-2 block">متن پیام *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full bg-white/5 border-purple-500/20 text-white rounded-md p-3 focus:outline-none focus:border-purple-500"
                    placeholder="موضوع درخواست یا پیشنهاد خود را شرح دهید..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  ثبت پیام
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Contact Info */}
      <div className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-black/20 to-[#1a1a1a]/20 border-[#333]/20">
          <CardContent className="p-8 text-center">
            <Mail className="w-12 h-12 text-purple-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">ارتباط مستقیم</h3>
            <p className="text-gray-300 mb-4">برای ارتباط با مجموعه، از راه تماس با ما پیام بفرستید.</p>
            <Button onClick={() => { window.location.href = '/contact'; }} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">تماس با ما</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Press;