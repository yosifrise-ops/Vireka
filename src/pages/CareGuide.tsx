import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Sparkles, Droplets, Shield, Sun, AlertCircle, CheckCircle, Gem } from 'lucide-react';

const CareGuide = () => {
  const careTips = [
    {
      icon: <Sparkles className="w-6 h-6 text-purple-500" />,
      title: 'تمیزکاری منظم',
      description: 'زیورآلات را با آب ولرم و شوینده ملایم تمیز کنید. برای طرح‌های پرجزئیات از برس بسیار نرم استفاده کنید.',
    },
    {
      icon: <Shield className="w-6 h-6 text-pink-500" />,
      title: 'نگهداری صحیح',
      description: 'هر قطعه را جداگانه در کیسه پارچه‌ای نرم یا جعبه زیورآلات نگهداری کنید تا خراشیده یا گره‌خورده نشود.',
    },
    {
      icon: <Droplets className="w-6 h-6 text-purple-500" />,
      title: 'دور نگه‌داشتن از رطوبت',
      description: 'پیش از شنا، حمام یا ورزش زیورآلات را خارج کنید تا در معرض آب، عرق و مواد شیمیایی قرار نگیرند.',
    },
    {
      icon: <Sun className="w-6 h-6 text-pink-500" />,
      title: 'کاهش تماس با نور مستقیم خورشید',
      description: 'قرار گرفتن طولانی‌مدت در نور مستقیم خورشید ممکن است به برخی سنگ‌ها و پوشش‌های تزئینی آسیب بزند.',
    },
  ];

  const materialCare = [
    {
      material: 'زیورآلات طلا',
      tips: [
        'با آب ولرم و شوینده ملایم تمیز کنید',
        'با پارچه نرم سطح را برق بیندازید',
        'از مواد شیمیایی قوی و پاک‌کننده‌های ساینده دوری کنید',
        'برای جلوگیری از خراش، قطعات را جدا نگهداری کنید',
        'تمیزکاری تخصصی سالانه پیشنهاد می‌شود',
      ],
      donts: [
        'هنگام شنا در آب کلردار از زیورآلات استفاده نکنید',
        'قطعه را در معرض شوینده‌های خانگی قرار ندهید',
        'از خمیردندان و مواد ساینده استفاده نکنید',
      ],
    },
    {
      material: 'زیورآلات نقره',
      tips: [
        'نقره را با دستمال مخصوص پولیش نقره تمیز کنید',
        'برای کاهش تیرگی، نقره را در کیسه دربسته و خشک نگهداری کنید',
        'با آب و شوینده ملایم تمیز کنید',
        'از روش‌های ساینده برای نقره نگین‌دار یا آبکاری‌شده استفاده نکنید',
        'تماس با هوا می‌تواند باعث تیرگی شود؛ نگهداری خشک و مناسب اهمیت دارد.',
      ],
      donts: [
        'نقره را از مواد دارای ترکیبات گوگردی دور نگه دارید',
        'نقره را جدا از فلزات دیگر نگهداری کنید',
        'از مواد شیمیایی قوی استفاده نکنید',
      ],
    },
    {
      material: 'زیورآلات الماس',
      tips: [
        'برای تمیزکاری نگین‌ها، روش مناسب نوع سنگ را از متخصص بپرسید',
        'برای جزئیات از برس بسیار نرم استفاده کنید',
        'هر قطعه را در محفظه جداگانه قرار دهید',
        'بررسی و تمیزکاری تخصصی در صورت نیاز انجام شود',
        'اتصالات و چنگک‌های نگهدارنده نگین را مرتب بررسی کنید',
      ],
      donts: [
        'هنگام فعالیت‌های سنگین از زیورآلات استفاده نکنید',
        'آن‌ها را در معرض سفیدکننده کلردار قرار ندهید',
        'قطعات را بدون محفظه و در کنار هم رها نکنید',
      ],
    },
    {
      material: 'زیورآلات سنگ‌دار',
      tips: [
        'روش تمیزکاری را بر اساس نوع سنگ انتخاب کنید',
        'از آب ولرم و شوینده ملایم استفاده کنید',
        'با پارچه نرم و بدون پرز خشک کنید',
        'آن‌ها را جدا از سنگ‌های سخت‌تر نگهداری کنید',
        'برای سنگ‌های نرم از دستگاه اولتراسونیک استفاده نکنید',
      ],
      donts: [
        'از تغییر ناگهانی دما جلوگیری کنید',
        'از مواد شیمیایی قوی استفاده نکنید',
        'در معرض نور مستقیم خورشید نگهداری نکنید',
      ],
    },
    {
      material: 'زیورآلات مرواریدی',
      tips: [
        'پس از هر بار استفاده با پارچه نرم پاک کنید',
        'فقط با شوینده بسیار ملایم تمیز کنید',
        'در کیسه پارچه‌ای نرم نگهداری کنید',
        'نخ یا رشته اتصال را به‌صورت دوره‌ای بررسی و در صورت نیاز تعویض کنید',
        'پیش از نگهداری اجازه دهید کاملاً در هوا خشک شود',
      ],
      donts: [
        'در معرض مواد شیمیایی و عطر قرار ندهید',
        'در کیسه پلاستیکی نگهداری نکنید',
        'از دستگاه تمیزکننده اولتراسونیک استفاده نکنید',
      ],
    },
  ];

  const troubleshooting = [
    {
      issue: 'کدرشدن نقره',
      solution: 'برای نقره بدون نگین و بدون آبکاری حساس، از دستمال مخصوص پولیش استفاده کنید. از سایش شدید خودداری کرده و طبق دستور سازنده تمیز کنید.',
    },
    {
      issue: 'کدرشدن نگین',
      solution: 'روش تمیزکاری را بر اساس جنس نگین انتخاب کنید؛ برخی سنگ‌ها به آمونیاک و محلول‌های قوی حساس‌اند. در صورت تردید به متخصص مراجعه کنید.',
    },
    {
      issue: 'کدرشدن طلا',
      solution: 'با آب و شوینده ملایم تمیز کنید و با پارچه مخصوص زیورآلات خشک و براق کنید. برای تمیزکاری عمیق، قطعه را به متخصص بسپارید.',
    },
    {
      issue: 'شل‌شدن نگین',
      solution: 'استفاده از قطعه را متوقف کنید و برای تعمیر به جواهرساز بسپارید. بررسی دوره‌ای اتصالات از بروز این مشکل جلوگیری می‌کند.',
    },
    {
      issue: 'گیرکردن قفل',
      solution: 'به قفل فشار وارد نکنید و از ابزار نوک‌تیز استفاده نکنید؛ برای بازبینی و تعمیر، قطعه را به متخصص بسپارید.',
    },
  ];

  const professionalCare = [
    {
      service: 'تمیزکاری تخصصی',
      frequency: 'هر ۶ تا ۱۲ ماه',
      description: 'تمیزکاری تخصصی، با توجه به جنس فلز و نوع نگین، آلودگی‌های عمیق را برطرف می‌کند.',
    },
    {
      service: 'بررسی چنگک نگین',
      frequency: 'هر ۶ ماه',
      description: 'بازبینی تخصصی از محکم بودن نگین‌ها و سلامت پایه‌ها اطمینان بیشتری ایجاد می‌کند.',
    },
    {
      service: 'آبکاری رودیوم',
      frequency: 'هر ۱ تا ۲ سال',
      description: 'برخی زیورآلات طلای سفید برای حفظ درخشش به آبکاری دوره‌ای رودیوم نیاز دارند.',
    },
    {
      service: 'تعویض نخ',
      frequency: 'هر ۱ تا ۲ سال',
      description: 'رشته مروارید و گردنبندهای مهره‌ای باید به‌طور دوره‌ای بررسی و در صورت نیاز دوباره نخ‌کشی شوند.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Section */}
      <div className="maleka-category-hero relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-[#1a1a1a]/30" />
        <div className="relative z-10 text-center px-4">
          <Gem className="w-16 h-16 text-purple-500 mx-auto mb-4" />
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">راهنمای نگهداری زیورآلات</h1>
          <p className="text-xl md:text-2xl text-gray-300">درخشش زیورآلات خود را حفظ کنید</p>
        </div>
      </div>

      {/* نکات اصلی نگهداری */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">نکات اصلی نگهداری</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {careTips.map((tip, index) => (
            <Card key={index} className="bg-white/5 border-purple-500/20 hover:border-purple-500/50 transition-all">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">{tip.icon}</div>
                <h3 className="text-white font-semibold mb-2">{tip.title}</h3>
                <p className="text-gray-400 text-sm">{tip.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* روش نگهداری بر اساس جنس */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">روش نگهداری بر اساس جنس</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materialCare.map((item, index) => (
            <Card key={index} className="bg-white/5 border-pink-500/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Gem className="w-5 h-5 text-pink-500" />
                  {item.material}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-purple-300 font-semibold mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Do's
                  </h4>
                  <ul className="space-y-1">
                    {item.tips.map((tip, i) => (
                      <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                        <span className="text-green-500">•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-red-300 font-semibold mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    مواردی که نباید انجام دهید
                  </h4>
                  <ul className="space-y-1">
                    {item.donts.map((dont, i) => (
                      <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                        <span className="text-red-500">•</span>
                        {dont}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* روش‌های تمیزکاری */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">روش‌های تمیزکاری</h2>
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="mild-soap" className="bg-white/5 border-purple-500/20 rounded-lg px-6">
              <AccordionTrigger className="text-white hover:text-purple-300 text-left">
                روش تمیزکاری با آب و صابون ملایم
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 pt-4">
                <div className="space-y-3">
                  <p>این روش برای تمیزکاری روزمره بسیاری از زیورآلات مناسب است.</p>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>چند قطره شوینده ملایم را با آب ولرم مخلوط کنید</li>
                    <li>قطعه را ۱۰ تا ۱۵ دقیقه در محلول قرار دهید</li>
                    <li>با مسواک بسیار نرم و به‌آرامی تمیز کنید</li>
                    <li>با آب تمیز به‌خوبی آبکشی کنید</li>
                    <li>با پارچه نرم و بدون پرز خشک کنید</li>
                  </ol>
                  <p className="text-yellow-300 text-sm">⚠️ برای مروارید و سنگ‌های نرم مناسب نیست</p>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="ammonia" className="bg-white/5 border-pink-500/20 rounded-lg px-6">
              <AccordionTrigger className="text-white hover:text-pink-300 text-left">
                محلول آمونیاک (فقط برای الماس و طلا)
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 pt-4">
                <div className="space-y-3">
                  <p>این روش تنها برای برخی قطعات مقاوم مناسب است؛ پیش از استفاده از محلول آمونیاک، سازگاری آن را با جنس قطعه بررسی کنید.</p>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>در صورت تأیید متخصص، محلول را طبق دستور ایمن و با رقیق‌سازی مناسب آماده کنید</li>
                    <li>از خیساندن طولانی‌مدت خودداری کنید</li>
                    <li>در صورت مجاز بودن، با برس نرم و بدون فشار تمیز کنید</li>
                    <li>با آب تمیز به‌خوبی آبکشی کنید</li>
                    <li>با پارچه نرم خشک کنید</li>
                  </ol>
                  <p className="text-yellow-300 text-sm">⚠️ برای مروارید، اوپال و سنگ‌های نرم استفاده نکنید</p>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="baking-soda" className="bg-white/5 border-purple-500/20 rounded-lg px-6">
              <AccordionTrigger className="text-white hover:text-purple-300 text-left">
                خمیر جوش‌شیرین (برای نقره)
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 pt-4">
                <div className="space-y-3">
                  <p>برای رفع تیرگی نقره، دستمال مخصوص پولیش معمولاً انتخاب مطمئن‌تری است.</p>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>از ساخت خمیر ساینده خودداری کنید؛ ممکن است به آبکاری یا سطح براق آسیب بزند</li>
                    <li>از روش‌های سایشی روی نقره نگین‌دار یا آبکاری‌شده استفاده نکنید</li>
                    <li>از دستمال نرم و مخصوص نقره استفاده کنید</li>
                    <li>در صورت سازگاری با قطعه، طبق دستور محصول تمیزکننده عمل کنید</li>
                    <li>در پایان با دستمال مخصوص نقره پولیش کنید</li>
                  </ol>
                  <p className="text-yellow-300 text-sm">⚠️ روی نگین‌ها و سطوح آبکاری‌شده از مواد ساینده استفاده نکنید</p>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="jewelry-cloth" className="bg-white/5 border-pink-500/20 rounded-lg px-6">
              <AccordionTrigger className="text-white hover:text-pink-300 text-left">
                روش استفاده از دستمال پولیش
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 pt-4">
                <div className="space-y-3">
                  <p>روشی ساده برای نگهداری روزمره و حفظ درخشش زیورآلات.</p>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>از دستمال مخصوص پولیش زیورآلات استفاده کنید</li>
                    <li>سطح را با حرکت‌های دایره‌ای و بدون فشار زیاد پاک کنید</li>
                    <li>به بخش‌های ظریف و پرجزئیات توجه کنید</li>
                    <li>در پایان سطح را به‌آرامی براق کنید</li>
                  </ol>
                  <p className="text-green-300 text-sm">✓ برای بسیاری از زیورآلات مناسب است؛ ابتدا دستور سازنده را بررسی کنید</p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      {/* Troubleshooting */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">مشکلات رایج و راهکارها</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {troubleshooting.map((item, index) => (
            <Card key={index} className="bg-white/5 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-purple-500" />
                  {item.issue}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">{item.solution}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Professional Care */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">خدمات نگهداری تخصصی</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {professionalCare.map((service, index) => (
            <Card key={index} className="bg-white/5 border-pink-500/20 text-center">
              <CardContent className="p-6">
                <Sparkles className="w-8 h-8 text-pink-500 mx-auto mb-4" />
                <h3 className="text-white font-semibold mb-2">{service.service}</h3>
                <p className="text-purple-300 text-sm mb-3">{service.frequency}</p>
                <p className="text-gray-400 text-sm">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Storage Tips */}
      <div className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-black/20 to-[#1a1a1a]/20 border-[#333]/20">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">روش‌های اصولی نگهداری</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="text-purple-300 font-semibold mb-3">نگهداری جداگانه</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>• هر قطعه را جداگانه نگهداری کنید</li>
                  <li>• از کیسه نرم یا محفظه جداگانه استفاده کنید</li>
                  <li>• برای جلوگیری از گره خوردن، زنجیرها را باز و جداگانه قرار دهید</li>
                </ul>
              </div>
              <div>
                <h4 className="text-pink-300 font-semibold mb-3">شرایط محیط نگهداری</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>• در جای خنک و خشک نگهداری کنید</li>
                  <li>• از محیط‌های مرطوب مانند حمام دور نگه دارید</li>
                  <li>• برای کنترل رطوبت از رطوبت‌گیر مناسب استفاده کنید</li>
                </ul>
              </div>
              <div>
                <h4 className="text-purple-300 font-semibold mb-3">نظم‌دهی و دسته‌بندی</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>• بر اساس نوع و جنس دسته‌بندی کنید</li>
                  <li>• قطعات پرکاربرد را در دسترس قرار دهید</li>
                  <li>• از جعبه‌های دارای آستر نرم استفاده کنید</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CareGuide;