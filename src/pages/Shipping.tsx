import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Truck, Package, Globe, Clock, Shield, CheckCircle } from 'lucide-react';

const Shipping = () => {
  const shippingInfo = [
    { icon: <Truck className="w-8 h-8 text-purple-500" />, title: 'هماهنگی ارسال', description: 'روش ارسال و هزینه آن بر اساس شهر مقصد و نوع سفارش پیش از نهایی‌سازی اعلام می‌شود.' },
    { icon: <Clock className="w-8 h-8 text-pink-500" />, title: 'زمان تحویل', description: 'زمان تقریبی تحویل پس از بررسی نشانی و هماهنگی با شرکت حمل‌ونقل اعلام خواهد شد.' },
    { icon: <Globe className="w-8 h-8 text-purple-500" />, title: 'محدوده ارسال ارسال', description: 'امکان ارسال به مقصد موردنظر را پیش از ثبت نهایی سفارش از پشتیبانی استعلام کنید.' },
    { icon: <Package className="w-8 h-8 text-pink-500" />, title: 'بسته‌بندی ایمن', description: 'سفارش‌ها برای محافظت از زیورآلات با دقت بسته‌بندی می‌شوند.' },
  ];

  const shippingZones = [
    {
      zone: 'ارسال داخل ایران',
      delivery: 'زمان تحویل پس از بررسی سفارش اعلام می‌شود',
      express: 'در صورت امکان، با هماهنگی فروشگاه',
      cost: 'بر اساس مقصد و روش ارسال اعلام می‌شود',
      expressCost: 'در صورت ارائه، جداگانه اعلام می‌شود',
    },
    {
      zone: 'ارسال خارج از ایران',
      delivery: 'نیازمند بررسی و تأیید پیش از سفارش',
      express: 'با هماهنگی قبلی',
      cost: 'پس از بررسی مقصد اعلام می‌شود',
      expressCost: 'پس از بررسی مقصد اعلام می‌شود',
    },
  ];

  const shippingProcess = [
    { step: '1', title: 'ثبت سفارش', description: 'پس از ثبت اطلاعات سفارش، جزئیات برای بررسی اولیه آماده می‌شود.' },
    { step: '2', title: 'بررسی سفارش', description: 'مشخصات کالا، نشانی و روش ارسال بررسی و هماهنگی‌های لازم انجام می‌شود.' },
    { step: '3', title: 'بسته‌بندی ایمن', description: 'زیورآلات با بسته‌بندی مناسب برای محافظت در مسیر آماده می‌شوند.' },
    { step: '4', title: 'تحویل به شرکت حمل‌ونقل', description: 'پس از هماهنگی و ارسال، اطلاعات پیگیری در صورت ارائه در اختیار خریدار قرار می‌گیرد.' },
    { step: '5', title: 'تحویل سفارش', description: 'مرسوله مطابق شرایط شرکت حمل‌ونقل به نشانی ثبت‌شده تحویل داده می‌شود.' },
  ];

  const customsRegulations = [];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Section */}
      <div className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-[#1a1a1a]/30" />
        <div className="relative z-10 text-center px-4">
          <Truck className="w-16 h-16 text-purple-500 mx-auto mb-4" />
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">اطلاعات ارسال</h1>
          <p className="text-xl md:text-2xl text-gray-300">ارسال مطمئن سفارش‌ها با بسته‌بندی ایمن</p>
        </div>
      </div>

      {/* Shipping Highlights */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-6">
          {shippingInfo.map((info, index) => (
            <Card key={index} className="bg-white/5 border-purple-500/20 hover:border-purple-500/50 transition-all text-center">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4">{info.icon}</div>
                <h3 className="text-white font-semibold mb-2">{info.title}</h3>
                <p className="text-gray-400 text-sm">{info.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* محدوده ارسال‌های ارسال */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">محدوده و شرایط ارسال</h2>
        <div className="overflow-x-auto">
          <table className="w-full bg-white/5 border-purple-500/20 rounded-lg">
            <thead>
              <tr className="border-b border-purple-500/20">
                <th className="p-4 text-left text-purple-300">محدوده ارسال</th>
                <th className="p-4 text-left text-purple-300">زمان ارسال عادی</th>
                <th className="p-4 text-left text-purple-300">زمان ارسال سریع</th>
                <th className="p-4 text-left text-purple-300">هزینه زمان ارسال عادی</th>
                <th className="p-4 text-left text-purple-300">هزینه زمان ارسال سریع</th>
              </tr>
            </thead>
            <tbody>
              {shippingZones.map((zone, index) => (
                <tr key={index} className="border-b border-purple-500/10 hover:bg-purple-500/5 transition-all">
                  <td className="p-4 text-white font-medium">{zone.zone}</td>
                  <td className="p-4 text-gray-300">{zone.delivery}</td>
                  <td className="p-4 text-gray-300">{zone.express}</td>
                  <td className="p-4 text-gray-300">{zone.cost}</td>
                  <td className="p-4 text-gray-300">{zone.expressCost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Shipping Process */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">مراحل انجام سفارش</h2>
        <div className="grid md:grid-cols-5 gap-4">
          {shippingProcess.map((step, index) => (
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
              {index < shippingProcess.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                  <div className="w-4 h-4 bg-purple-500 rounded-full" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* پیگیری سفارش */}
      <div className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-black/20 to-[#1a1a1a]/20 border-[#333]/20">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-shrink-0">
                <Package className="w-16 h-16 text-purple-500" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-2">پیگیری سفارش</h3>
                <p className="text-gray-300">
                  Enter your order ID or tracking number to see the real-time status of your shipment.
                </p>
              </div>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 whitespace-nowrap">
                Track Order
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* International Customs */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">اطلاعات گمرکی ارسال بین‌المللی</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {customsRegulations.map((regulation, index) => (
            <Card key={index} className="bg-white/5 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-purple-500" />
                  {regulation.country}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-purple-300 text-sm font-medium">قوانین</p>
                    <p className="text-gray-300 text-sm">{regulation.regulation}</p>
                  </div>
                  <div>
                    <p className="text-pink-300 text-sm font-medium">توضیحات</p>
                    <p className="text-gray-300 text-sm">{regulation.note}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* نکات مهم */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">نکات مهم</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-white/5 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                خدمات قابل هماهنگی
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                  <span>امکان پیگیری سفارش‌ها</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                  <span>بیمه مرسوله‌های ارزشمند</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                  <span>بسته‌بندی محرمانه و ایمن</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                  <span>روش‌های متنوع ارسال</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-pink-500/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Shield className="w-5 h-5 text-pink-500" />
                شرایط تحویل
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-pink-500 mt-1 flex-shrink-0" />
                  <span>ثبت شماره همراه معتبر برای تحویل سفارش ضروری است</span>
                </li>
                <li className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-pink-500 mt-1 flex-shrink-0" />
                  <span>برای تحویل برخی سفارش‌های ارزشمند ممکن است هماهنگی بیشتری لازم باشد.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-pink-500 mt-1 flex-shrink-0" />
                  <span>نشانی باید برای شرکت حمل‌ونقل قابل دسترسی باشد</span>
                </li>
                <li className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-pink-500 mt-1 flex-shrink-0" />
                  <span>صندوق پستی به‌عنوان نشانی تحویل پذیرفته نمی‌شود</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Shipping;