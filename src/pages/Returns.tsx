import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { RotateCcw, RefreshCw, AlertCircle, CheckCircle, Clock, Ban } from 'lucide-react';

const Returns = () => {
  const [formData, setFormData] = useState({
    orderId: '',
    email: '',
    reason: '',
    description: '',
  });

  const handleReturnRequest = (e: React.FormEvent) => {
    e.preventDefault();
    toast.info('فرم درخواست بازگشت هنوز به سامانه پشتیبانی متصل نیست؛ اطلاعات شما ارسال یا ذخیره نمی‌شود. لطفاً از صفحه تماس با ما با فروشگاه هماهنگ کنید.');
  };

  const returnPolicy = [
    {
      title: 'شرایط بازگشت کالا',
      icon: <Clock className="w-6 h-6 text-purple-500" />,
      content: 'امکان بازگشت کالا بر اساس شرایط فروش، وضعیت محصول و مهلت درج‌شده در فاکتور بررسی می‌شود. پیش از ارسال کالا، حتماً با پشتیبانی هماهنگ کنید.',
    },
    {
      title: 'فرایند بازپرداخت',
      icon: <RefreshCw className="w-6 h-6 text-pink-500" />,
      content: 'روش و زمان بازپرداخت پس از دریافت و بررسی کالای مرجوعی و تأیید درخواست، با خریدار هماهنگ خواهد شد.',
    },
    {
      title: 'تعویض کالا',
      icon: <RotateCcw className="w-6 h-6 text-purple-500" />,
      content: 'امکان تعویض به نوع محصول، موجودی و شرایط فروش وابسته است. پیش از ارسال کالا برای تعویض، با پشتیبانی هماهنگ کنید.',
    },
  ];

  const returnSteps = [
    { step: '۱', title: 'ثبت درخواست', description: 'شماره سفارش و مشخصات کالای موردنظر را آماده کنید و با پشتیبانی تماس بگیرید.' },
    { step: '۲', title: 'اعلام جزئیات', description: 'علت درخواست و توضیحات لازم را در اختیار پشتیبانی قرار دهید.' },
    { step: '۳', title: 'بررسی درخواست', description: 'شرایط محصول و امکان بازگشت یا تعویض توسط فروشگاه بررسی می‌شود.' },
    { step: '۴', title: 'آماده‌سازی کالا', description: 'در صورت تأیید، کالا را همراه بسته‌بندی و متعلقات اصلی آماده کنید.' },
    { step: '۵', title: 'هماهنگی ارسال', description: 'روش و نشانی ارسال کالا با پشتیبانی هماهنگ می‌شود.' },
    { step: '۶', title: 'پیگیری نتیجه', description: 'پس از دریافت و بررسی کالا، نتیجه و روش بازپرداخت یا تعویض اطلاع داده می‌شود.' },
  ];

  const eligibleItems = [
    'کالای استفاده‌نشده و در وضعیت اولیه',
    'محصول همراه با بسته‌بندی و متعلقات اصلی',
    'محصول دارای فاکتور یا شناسه سفارش',
    'درخواست ثبت‌شده در بازه زمانی مورد تأیید فروشگاه',
  ];

  const ineligibleItems = [
    'کالای سفارشی یا شخصی‌سازی‌شده، مگر با تأیید فروشگاه',
    'محصول استفاده‌شده یا آسیب‌دیده بر اثر استفاده',
    'کالای فاقد بسته‌بندی یا متعلقات اصلی',
    'درخواست خارج از شرایط بازگشت اعلام‌شده',
    'گوشواره‌ها در مواردی که محدودیت بهداشتی اعمال می‌شود',
  ];

  const returnReasons = [
    'کالای اشتباه دریافت شده است',
    'کالا هنگام ارسال آسیب دیده است',
    'مشخصات کالا با توضیحات مطابقت ندارد',
    'سایز محصول مناسب نیست',
    'انصراف از خرید',
    'مشکل در کیفیت محصول',
    'سایر موارد',
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Section */}
      <div className="maleka-category-hero relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-[#1a1a1a]/30" />
        <div className="relative z-10 text-center px-4">
          <RotateCcw className="w-16 h-16 text-purple-500 mx-auto mb-4" />
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">بازگشت و تعویض کالا</h1>
          <p className="text-xl md:text-2xl text-gray-300">فرایند روشن و ساده درخواست بازگشت کالا</p>
        </div>
      </div>

      {/* Return Policy Overview */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">شرایط بازگشت کالا</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {returnPolicy.map((policy, index) => (
            <Card key={index} className="bg-white/5 border-purple-500/20 hover:border-purple-500/50 transition-all">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  {policy.icon}
                  <CardTitle className="text-white text-xl">{policy.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">{policy.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Return Process Steps */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">مراحل درخواست بازگشت</h2>
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          {returnSteps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="bg-white/5 border-pink-500/20 h-full">
                <CardHeader>
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold mb-4">
                    {step.step}
                  </div>
                  <CardTitle className="text-white text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 text-sm">{step.description}</p>
                </CardContent>
              </Card>
              {index < returnSteps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                  <div className="w-4 h-4 bg-purple-500 rounded-full" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Eligibility */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-white/5 border-green-500/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-500" />
                شرایط قابل بررسی برای بازگشت
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {eligibleItems.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-300">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-red-500/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Ban className="w-6 h-6 text-red-500" />
                موارد غیرقابل بازگشت
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {ineligibleItems.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-300">
                    <Ban className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* فرم درخواست بازگشت */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">ثبت درخواست بازگشت</h2>
          <Card className="bg-white/5 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white">فرم درخواست بازگشت</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReturnRequest} className="space-y-6">
                <div>
                  <Label htmlFor="orderId" className="text-white">شناسه سفارش *</Label>
                  <Input
                    id="orderId"
                    value={formData.orderId}
                    onChange={(e) => setFormData({ ...formData, orderId: e.target.value })}
                    required
                    className="bg-white/5 border-purple-500/20 text-white"
                    placeholder="برای نمونه: MK-123456"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-white">نشانی ایمیل *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-white/5 border-purple-500/20 text-white"
                    placeholder="نشانی ایمیل شما"
                  />
                </div>

                <div>
                  <Label htmlFor="reason" className="text-white">دلیل درخواست *</Label>
                  <Select value={formData.reason} onValueChange={(value) => setFormData({ ...formData, reason: value })}>
                    <SelectTrigger className="bg-white/5 border-purple-500/20 text-white">
                      <SelectValue placeholder="دلیل درخواست را انتخاب کنید" />
                    </SelectTrigger>
                    <SelectContent>
                      {returnReasons.map((reason) => (
                        <SelectItem key={reason} value={reason}>
                          {reason}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="description" className="text-white">توضیحات تکمیلی</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="bg-white/5 border-purple-500/20 text-white"
                    placeholder="جزئیات درخواست خود را بنویسید..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  ثبت درخواست بازگشت
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* نکات مهم */}
      <div className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-black/20 to-[#1a1a1a]/20 border-[#333]/20">
          <CardContent className="p-8">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-8 h-8 text-purple-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-white mb-4">نکات مهم</h3>
                <ul className="space-y-3 text-gray-300">
                  <li>• هزینه و روش ارسال کالای معیوب یا اشتباه باید با پشتیبانی هماهنگ شود.</li>
                  <li>• در سایر موارد ممکن است هزینه ارسال بر عهده خریدار باشد؛ پیش از ارسال استعلام کنید.</li>
                  <li>• زمان بازپرداخت به روش پرداخت و تأیید درخواست بستگی دارد.</li>
                  <li>• هرگونه اعتبار خرید فقط در صورت تأیید و اعلام فروشگاه اعمال می‌شود.</li>
                  <li>• برای پیگیری درخواست با پشتیبانی فروشگاه تماس بگیرید.</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ارتباط با پشتیبانی */}
      <div className="container mx-auto px-4 py-16">
        <Card className="bg-white/5 border-pink-500/20">
          <CardContent className="p-8 text-center">
            <AlertCircle className="w-12 h-12 text-pink-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">به راهنمایی نیاز دارید؟</h3>
            <p className="text-gray-300 mb-6">
              برای بررسی شرایط بازگشت یا تعویض، از راه تماس با ما با پشتیبانی در ارتباط باشید.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button onClick={() => { window.location.href = '/contact'; }} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                ارتباط با پشتیبانی
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Returns;