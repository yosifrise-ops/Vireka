import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Ruler, Circle, CircleDot } from 'lucide-react';

const ringSizes = Array.from({ length: 27 }, (_, index) => 44 + index);

const bangleSizes = [
  { size: 'صفر زنانه', diameter: '۵۰٫۸', hand: '۱۶' },
  { size: 'یک زنانه', diameter: '۵۴', hand: '۱۷' },
  { size: 'دو زنانه', diameter: '۵۷٫۲', hand: '۱۸' },
  { size: 'سه زنانه', diameter: '۶۰٫۳', hand: '۱۹' },
  { size: 'چهار زنانه', diameter: '۶۳٫۵', hand: '۲۰' },
  { size: 'پنج زنانه', diameter: '۶۶٫۷', hand: '۲۱' },
  { size: 'شش زنانه', diameter: '۶۹٫۹', hand: '۲۲' },
  { size: 'هفت زنانه', diameter: '۷۳٫۰', hand: '۲۳' },
  { size: 'هشت زنانه', diameter: '۷۶٫۲', hand: '۲۴' },
];

const necklaceLengths = [
  { name: 'چوکر', length: '۳۶ تا ۴۱ سانتی‌متر', description: 'نزدیک گردن قرار می‌گیرد و برای استفاده لایه‌ای مناسب است.' },
  { name: 'پرنسس', length: '۴۳ تا ۴۸ سانتی‌متر', description: 'طولی پرطرفدار که کمی پایین‌تر از استخوان ترقوه قرار می‌گیرد.' },
  { name: 'ماتینه', length: '۵۱ تا ۶۱ سانتی‌متر', description: 'طولی رسمی و شیک که معمولاً در میانه سینه قرار می‌گیرد.' },
  { name: 'اپرا', length: '۷۱ تا ۹۱ سانتی‌متر', description: 'گردنبندی بلند که می‌توان آن را دولایه یا آزاد استفاده کرد.' },
  { name: 'ریسه', length: 'بیش از ۱۰۱ سانتی‌متر', description: 'گردنبندی بسیار بلند که قابلیت چند دور پیچیدن دور گردن را دارد.' },
];

const braceletSizes = [
  { size: 'کوچک', wrist: '۱۴ تا ۱۵٫۲', bracelet: '۱۶٫۵ تا ۱۷٫۸' },
  { size: 'متوسط', wrist: '۱۵٫۲ تا ۱۶٫۵', bracelet: '۱۷٫۸ تا ۱۹٫۱' },
  { size: 'بزرگ', wrist: '۱۶٫۵ تا ۱۷٫۸', bracelet: '۱۹٫۱ تا ۲۰٫۳' },
  { size: 'خیلی بزرگ', wrist: '۱۷٫۸ تا ۱۹٫۱', bracelet: '۲۰٫۳ تا ۲۱٫۶' },
];

const normalizeNumber = (value: string) => value
  .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
  .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
  .replace(/[٬]/g, '')
  .replace(/[٫,]/g, '.');

const formatNumber = (value: number) => new Intl.NumberFormat('fa-IR', {
  maximumFractionDigits: 1,
}).format(value);

const SizeGuide = () => {
  const [diameter, setDiameter] = useState('');
  const [ringResult, setRingResult] = useState<{ size: number; circumference: number } | null>(null);
  const [error, setError] = useState('');

  const calculateRingSize = () => {
    const measuredDiameter = Number(normalizeNumber(diameter));
    if (!Number.isFinite(measuredDiameter) || measuredDiameter < 14 || measuredDiameter > 22.3) {
      setRingResult(null);
      setError('قطر داخلی باید عددی معتبر بین ۱۴ تا ۲۲٫۳ میلی‌متر باشد تا در محدوده جدول سایز ۴۴ تا ۷۰ قرار بگیرد.');
      return;
    }
    const circumference = measuredDiameter * Math.PI;
    setRingResult({ size: Math.round(circumference), circumference });
    setError('');
  };

  return (
    <main className="min-h-screen bg-[#0a0f14]" dir="rtl">
      <section className="relative min-h-[38vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#18222b] via-[#0d1217] to-black" />
        <div className="relative z-10 text-center px-4 py-20">
          <Ruler className="w-14 h-14 text-[#C5D0D9] mx-auto mb-4" />
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">راهنمای اندازه‌گیری زیورآلات</h1>
          <p className="text-base md:text-xl text-gray-300">اندازه درست را با معیارهای رایج ایران پیدا کنید.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:py-16">
        <Card className="bg-white/5 border-[#aebbc6]/20 max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-white text-center text-2xl">محاسبه‌گر سایز انگشتر</CardTitle>
            <p className="text-center text-sm text-white/55 leading-7">
              قطر داخلی انگشتری که اندازه دستتان است را بر حسب میلی‌متر وارد کنید.
            </p>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <Label htmlFor="diameter" className="text-white">قطر داخلی انگشتر (میلی‌متر)</Label>
              <Input
                id="diameter"
                type="text"
                inputMode="decimal"
                value={diameter}
                onChange={(event) => {
                  setDiameter(event.target.value);
                  setRingResult(null);
                  setError('');
                }}
                placeholder="برای نمونه: ۱۷٫۳"
                className="mt-2 bg-white/5 border-[#aebbc6]/25 text-white"
              />
            </div>
            <Button onClick={calculateRingSize} className="w-full bg-[#53616c] hover:bg-[#657582] text-white">
              محاسبه سایز ایرانی
            </Button>
            {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
            {ringResult && (
              <div aria-live="polite" className="text-center p-5 bg-[#aebbc6]/10 border border-[#aebbc6]/20 rounded-xl">
                <p className="text-white/65 mb-2">سایز پیشنهادی ایران / اروپا</p>
                <p className="text-4xl font-bold text-[#e2e8ed]">{formatNumber(ringResult.size)}</p>
                <p className="text-sm text-white/65 mt-2">
                  محیط داخلی تقریبی: {formatNumber(ringResult.circumference)} میلی‌متر
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      <section className="container mx-auto px-4 pb-14 md:pb-16">
        <Tabs defaultValue="rings" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto bg-white/5 gap-1">
            <TabsTrigger value="rings" className="data-[state=active]:bg-[#53616c] py-3">
              <CircleDot className="w-4 h-4 ml-2" /> انگشتر
            </TabsTrigger>
            <TabsTrigger value="bangles" className="data-[state=active]:bg-[#53616c] py-3">
              <Circle className="w-4 h-4 ml-2" /> النگو
            </TabsTrigger>
            <TabsTrigger value="necklaces" className="data-[state=active]:bg-[#53616c] py-3">
              <CircleDot className="w-4 h-4 ml-2" /> گردنبند
            </TabsTrigger>
            <TabsTrigger value="bracelets" className="data-[state=active]:bg-[#53616c] py-3">
              <CircleDot className="w-4 h-4 ml-2" /> دستبند
            </TabsTrigger>
          </TabsList>

          <TabsContent value="rings" className="mt-6">
            <Card className="bg-white/5 border-[#aebbc6]/20">
              <CardHeader>
                <CardTitle className="text-white">جدول سایز انگشتر ایران / اروپا</CardTitle>
                <p className="text-sm text-white/55 leading-7">
                  در این روش، عدد سایز برابر محیط داخلی حلقه بر حسب میلی‌متر است؛ قطرها از رابطه محیط تقسیم بر عدد پی محاسبه شده‌اند.
                </p>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[380px] text-right">
                    <thead>
                      <tr className="border-b border-[#aebbc6]/20 text-[#dce4ea]">
                        <th className="p-3">سایز ایران / اروپا</th>
                        <th className="p-3">محیط داخلی (میلی‌متر)</th>
                        <th className="p-3">قطر داخلی (میلی‌متر)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ringSizes.map((size) => (
                        <tr key={size} className="border-b border-white/5 text-white/75 hover:bg-white/5">
                          <td className="p-3 font-semibold">{formatNumber(size)}</td>
                          <td className="p-3">{formatNumber(size)}</td>
                          <td className="p-3">{formatNumber(size / Math.PI)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-white/45 leading-7 mt-4">
                  این جدول راهنمای عمومی است. ضخامت رکاب، فرم انگشت و تفاوت قالب سازندگان می‌تواند روی راحتی انگشتر اثر بگذارد؛ سایز نهایی محصول را با فروشگاه تطبیق دهید.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bangles" className="mt-6">
            <Card className="bg-white/5 border-[#aebbc6]/20">
              <CardHeader>
                <CardTitle className="text-white">جدول سایز النگو در ایران</CardTitle>
                <p className="text-sm text-white/55 leading-7">
                  برای النگوی بسته، قطر داخلی النگو و پهن‌ترین بخش دست معیار است؛ اندازه دور مچ به‌تنهایی کافی نیست.
                </p>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[360px] text-right">
                    <thead>
                      <tr className="border-b border-[#aebbc6]/20 text-[#dce4ea]">
                        <th className="p-3">سایز ایرانی</th>
                        <th className="p-3">قطر داخلی (میلی‌متر)</th>
                        <th className="p-3">دور دست تقریبی (سانتی‌متر)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bangleSizes.map((size) => (
                        <tr key={size.size} className="border-b border-white/5 text-white/75 hover:bg-white/5">
                          <td className="p-3 font-semibold">{size.size}</td>
                          <td className="p-3">{size.diameter}</td>
                          <td className="p-3">{size.hand}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-white/45 leading-7 mt-4">
                  برای اندازه‌گیری، شست را کنار انگشت کوچک جمع کنید و پهن‌ترین قسمت دست را اندازه بگیرید. اگر النگو پهن یا ضخیم است، فضای راحتی را هم در نظر بگیرید.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="necklaces" className="mt-6">
            <Card className="bg-white/5 border-[#aebbc6]/20">
              <CardHeader><CardTitle className="text-white">راهنمای طول گردنبند</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {necklaceLengths.map((item) => (
                  <div key={item.name} className="p-4 bg-black/20 rounded-lg border border-[#aebbc6]/10">
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                      <h4 className="text-white font-semibold">{item.name}</h4>
                      <span className="text-[#dce4ea] font-medium">{item.length}</span>
                    </div>
                    <p className="text-white/55 text-sm leading-7">{item.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bracelets" className="mt-6">
            <Card className="bg-white/5 border-[#aebbc6]/20">
              <CardHeader>
                <CardTitle className="text-white">جدول سایز دستبند</CardTitle>
                <p className="text-sm text-white/55 leading-7">اندازه‌ها بر حسب سانتی‌متر هستند و برای انتخاب اولیه به کار می‌روند.</p>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[340px] text-right">
                    <thead>
                      <tr className="border-b border-[#aebbc6]/20 text-[#dce4ea]">
                        <th className="p-3">اندازه</th>
                        <th className="p-3">دور مچ (سانتی‌متر)</th>
                        <th className="p-3">طول دستبند (سانتی‌متر)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {braceletSizes.map((size) => (
                        <tr key={size.size} className="border-b border-white/5 text-white/75 hover:bg-white/5">
                          <td className="p-3 font-semibold">{size.size}</td>
                          <td className="p-3">{size.wrist}</td>
                          <td className="p-3">{size.bracelet}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold text-white text-center mb-8">روش درست اندازه‌گیری</h2>
        <div className="grid md:grid-cols-3 gap-5">
          <Card className="bg-white/5 border-[#aebbc6]/20">
            <CardHeader><CardTitle className="text-white flex items-center gap-2"><CircleDot className="w-5 h-5 text-[#C5D0D9]" /> انگشتر</CardTitle></CardHeader>
            <CardContent>
              <ul className="space-y-3 text-white/60 text-sm leading-7">
                <li>• قطر داخلی یک انگشتر مناسب را با خط‌کش میلی‌متری اندازه بگیرید.</li>
                <li>• یا نخ غیرکشسان را دور انگشت بپیچید و طول آن را به میلی‌متر بخوانید.</li>
                <li>• اگر اندازه بین دو سایز بود، پهنای رکاب و راحتی موردنظر را در نظر بگیرید.</li>
                <li>• انگشت را در دمای معمولی و بدون فشار اندازه‌گیری کنید.</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-[#aebbc6]/20">
            <CardHeader><CardTitle className="text-white flex items-center gap-2"><Circle className="w-5 h-5 text-[#C5D0D9]" /> النگو</CardTitle></CardHeader>
            <CardContent>
              <ul className="space-y-3 text-white/60 text-sm leading-7">
                <li>• شست را جمع کنید و انگشتان را کنار هم قرار دهید.</li>
                <li>• پهن‌ترین قسمت دست را با نخ یا متر نرم اندازه بگیرید.</li>
                <li>• اگر النگوی مناسب دارید، قطر داخلی آن را از لبه داخلی تا لبه داخلی بخوانید.</li>
                <li>• النگوهای پهن و ضخیم به فضای بیشتری برای عبور از دست نیاز دارند.</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-[#aebbc6]/20">
            <CardHeader><CardTitle className="text-white flex items-center gap-2"><CircleDot className="w-5 h-5 text-[#C5D0D9]" /> دستبند و گردنبند</CardTitle></CardHeader>
            <CardContent>
              <ul className="space-y-3 text-white/60 text-sm leading-7">
                <li>• دور مچ را درست پشت استخوان مچ اندازه بگیرید.</li>
                <li>• برای دستبند زنجیری، حدود ۱٫۵ تا ۲ سانتی‌متر آزادی در نظر بگیرید.</li>
                <li>• طول گردنبند را روی بدن یا با یک گردنبند مشابه بررسی کنید.</li>
                <li>• اندازه‌ها ممکن است با توجه به مدل و سلیقه شخصی تغییر کنند.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
};

export default SizeGuide;
