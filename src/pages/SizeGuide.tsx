import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Ruler, Circle, CircleDot } from 'lucide-react';

const SizeGuide = () => {
  const [ringSize, setRingSize] = useState('');
  const [diameter, setDiameter] = useState('');

  const calculateRingSize = () => {
    if (diameter) {
      const dia = parseFloat(diameter);
      // محاسبه محیط تقریبی از روی قطر داخلی حلقه (محیط = قطر × π)
      const circumference = (dia * Math.PI).toFixed(1);
      setRingSize(circumference);
    }
  };

  const ringSizes = [
    { india: '5', us: '4.5', uk: 'I 1/2', diameter: '14.9' },
    { india: '6', us: '5.5', uk: 'L', diameter: '15.7' },
    { india: '7', us: '6.5', uk: 'N', diameter: '16.5' },
    { india: '8', us: '7.5', uk: 'P', diameter: '17.3' },
    { india: '9', us: '8.5', uk: 'R', diameter: '18.1' },
    { india: '10', us: '9.5', uk: 'T', diameter: '18.9' },
    { india: '11', us: '10.5', uk: 'V', diameter: '19.8' },
    { india: '12', us: '11.5', uk: 'X', diameter: '20.6' },
    { india: '13', us: '12.5', uk: 'Z', diameter: '21.4' },
    { india: '14', us: '13.5', uk: 'Z+4', diameter: '22.2' },
  ];

  const bangleSizes = [
    { size: '2.2', diameter: '56', circumference: '176' },
    { size: '2.4', diameter: '60.8', circumference: '191' },
    { size: '2.6', diameter: '66', circumference: '207' },
    { size: '2.8', diameter: '71', circumference: '223' },
    { size: '2.10', diameter: '73.6', circumference: '231' },
  ];

  const necklaceLengths = [
    { name: 'چوکر', length: '14-16"', description: 'دور گردن قرار می‌گیرد و برای استفاده لایه‌ای مناسب است.' },
    { name: 'پرنسس', length: '17-19"', description: 'طول پرطرفدار که کمی پایین‌تر از استخوان ترقوه قرار می‌گیرد.' },
    { name: 'ماتینه', length: '20-24"', description: 'طولی رسمی و شیک که در میانه سینه قرار می‌گیرد.' },
    { name: 'اپرا', length: '28-36"', description: 'طولی بلند که می‌توان آن را دولایه یا به‌صورت آزاد استفاده کرد.' },
    { name: 'ریسه', length: '40+"', description: 'بسیار بلند و قابل پیچیدن به دور گردن در چند دور.' },
  ];

  const braceletSizes = [
    { size: 'S', wrist: '5.5-6"', braceletLength: '6.5-7"' },
    { size: 'M', wrist: '6-6.5"', braceletLength: '7-7.5"' },
    { size: 'L', wrist: '6.5-7"', braceletLength: '7.5-8"' },
    { size: 'XL', wrist: '7-7.5"', braceletLength: '8-8.5"' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Section */}
      <div className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-[#1a1a1a]/30" />
        <div className="relative z-10 text-center px-4">
          <Ruler className="w-16 h-16 text-purple-500 mx-auto mb-4" />
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">راهنمای اندازه</h1>
          <p className="text-xl md:text-2xl text-gray-300">اندازه مناسب خود را پیدا کنید</p>
        </div>
      </div>

      {/* Size Calculator */}
      <div className="container mx-auto px-4 py-16">
        <Card className="bg-white/5 border-purple-500/20 max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-white text-center text-2xl">محاسبه‌گر سایز انگشتر</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="diameter" className="text-white">قطر داخلی انگشتر (میلی‌متر) *</Label>
              <Input
                id="diameter"
                type="number"
                step="0.1"
                value={diameter}
                onChange={(e) => setDiameter(e.target.value)}
                placeholder="برای نمونه: ۱۷٫۳"
                className="bg-white/5 border-purple-500/20 text-white"
              />
            </div>
            <Button
              onClick={calculateRingSize}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              محاسبه محیط تقریبی
            </Button>
            {ringSize && (
              <div className="text-center p-4 bg-black/10 rounded-lg">
                <p className="text-gray-400 mb-2">محیط تقریبی انگشتر:</p>
                <p className="text-4xl font-bold text-purple-300">{ringSize} میلی‌متر</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Size Charts */}
      <div className="container mx-auto px-4 py-16">
        <Tabs defaultValue="rings" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-white/5">
            <TabsTrigger value="rings" className="data-[state=active]:bg-purple-600">
              <CircleDot className="w-4 h-4 mr-2" />
              انگشترها
            </TabsTrigger>
            <TabsTrigger value="bangles" className="data-[state=active]:bg-purple-600">
              <Circle className="w-4 h-4 mr-2" />
              النگو
            </TabsTrigger>
            <TabsTrigger value="necklaces" className="data-[state=active]:bg-purple-600">
              <CircleDot className="w-4 h-4 mr-2" />
              گردنبند
            </TabsTrigger>
            <TabsTrigger value="bracelets" className="data-[state=active]:bg-purple-600">
              <CircleDot className="w-4 h-4 mr-2" />
              دستبندها
            </TabsTrigger>
          </TabsList>

          <TabsContent value="rings" className="mt-8">
            <Card className="bg-white/5 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">جدول سایز انگشتر</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-purple-500/20">
                        <th className="p-4 text-left text-purple-300">استاندارد هند</th>
                        <th className="p-4 text-left text-purple-300">آمریکا</th>
                        <th className="p-4 text-left text-purple-300">بریتانیا</th>
                        <th className="p-4 text-left text-purple-300">قطر (میلی‌متر)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ringSizes.map((size, index) => (
                        <tr key={index} className="border-b border-purple-500/10 hover:bg-purple-500/5">
                          <td className="p-4 text-white font-medium">{size.india}</td>
                          <td className="p-4 text-gray-300">{size.us}</td>
                          <td className="p-4 text-gray-300">{size.uk}</td>
                          <td className="p-4 text-gray-300">{size.diameter}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bangles" className="mt-8">
            <Card className="bg-white/5 border-pink-500/20">
              <CardHeader>
                <CardTitle className="text-white">جدول سایز النگو</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-pink-500/20">
                        <th className="p-4 text-left text-pink-300">سایز (اینچ)</th>
                        <th className="p-4 text-left text-pink-300">قطر (میلی‌متر)</th>
                        <th className="p-4 text-left text-pink-300">محیط (میلی‌متر)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bangleSizes.map((size, index) => (
                        <tr key={index} className="border-b border-pink-500/10 hover:bg-pink-500/5">
                          <td className="p-4 text-white font-medium">{size.size}</td>
                          <td className="p-4 text-gray-300">{size.diameter}</td>
                          <td className="p-4 text-gray-300">{size.circumference}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="necklaces" className="mt-8">
            <Card className="bg-white/5 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">راهنمای طول گردنبند</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {necklaceLengths.map((item, index) => (
                    <div key={index} className="p-4 bg-black/10 rounded-lg border border-[#333]/20">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-white font-semibold">{item.name}</h4>
                        <span className="text-purple-300 font-medium">{item.length}</span>
                      </div>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bracelets" className="mt-8">
            <Card className="bg-white/5 border-pink-500/20">
              <CardHeader>
                <CardTitle className="text-white">جدول سایز دستبند</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-pink-500/20">
                        <th className="p-4 text-left text-pink-300">سایز</th>
                        <th className="p-4 text-left text-pink-300">Wrist سایز</th>
                        <th className="p-4 text-left text-pink-300">طول دستبند</th>
                      </tr>
                    </thead>
                    <tbody>
                      {braceletSizes.map((size, index) => (
                        <tr key={index} className="border-b border-pink-500/10 hover:bg-pink-500/5">
                          <td className="p-4 text-white font-medium">{size.size}</td>
                          <td className="p-4 text-gray-300">{size.wrist}</td>
                          <td className="p-4 text-gray-300">{size.braceletLength}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Measurement Tips */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">روش اندازه‌گیری</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-white/5 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <CircleDot className="w-5 h-5 text-purple-500" />
                انگشترها
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>• از نخ یا نوار کاغذی استفاده کنید</li>
                <li>• آن را دور انگشت و در محل قرارگیری حلقه بپیچید</li>
                <li>• محل روی‌هم‌افتادن دو سر را علامت بزنید</li>
                <li>• طول را با خط‌کش و بر حسب میلی‌متر اندازه بگیرید</li>
                <li>• برای نتیجه بهتر، در پایان روز اندازه بگیرید</li>
                <li>• رکاب‌های پهن ممکن است به سایز بزرگ‌تری نیاز داشته باشند</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-pink-500/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Circle className="w-5 h-5 text-pink-500" />
                النگو
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>• انگشتان را کنار هم و جمع نگه دارید</li>
                <li>• پهن‌ترین بخش دست را اندازه بگیرید</li>
                <li>• از متر پارچه‌ای انعطاف‌پذیر استفاده کنید</li>
                <li>• برای راحتی، حدود نیم اینچ به اندازه اضافه کنید</li>
                <li>• اندازه بندهای انگشت را نیز در نظر بگیرید</li>
                <li>• عصرها که دست ممکن است کمی بزرگ‌تر باشد اندازه بگیرید</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <CircleDot className="w-5 h-5 text-purple-500" />
                دستبندها & گردنبند
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>• برای دستبند، دور مچ را اندازه بگیرید</li>
                <li>• برای راحتی، نیم تا یک اینچ آزادی در نظر بگیرید</li>
                <li>• برای گردنبند، از دور گردن تا محل دلخواه را اندازه بگیرید</li>
                <li>• قد و فرم اندام را نیز در نظر بگیرید</li>
                <li>• برای استفاده چندلایه، طول‌های متفاوت انتخاب کنید</li>
                <li>• برای تصور بهتر طول، از یک گردنبند مشابه کمک بگیرید</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Tips */}
      <div className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-black/20 to-[#1a1a1a]/20 border-[#333]/20">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">نکاتی برای اندازه‌گیری دقیق</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-gray-300">برای دقت بیشتر چند بار اندازه‌گیری کنید</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-pink-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-gray-300">اندازه‌گیری عصرها ممکن است دقیق‌تر باشد</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-gray-300">تغییر دما می‌تواند بر اندازه انگشت اثر بگذارد</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-pink-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-gray-300">همان انگشتی را اندازه بگیرید که انگشتر در آن استفاده می‌شود</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-gray-300">رکاب‌های پهن ممکن است به سایز بزرگ‌تری نیاز داشته باشند</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-pink-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-gray-300">اگر بین دو سایز مردد هستید، اندازه بزرگ‌تر را انتخاب کنید</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SizeGuide;