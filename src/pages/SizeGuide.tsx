import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Ruler, CircleDot, Fingerprint, Info } from 'lucide-react';

type RingSize = {
  iran: number;
  diameter: number;
  circumference: number;
};

const ringSizes: RingSize[] = [
  { iran: 4, diameter: 14.9, circumference: 46.9 },
  { iran: 5, diameter: 15.7, circumference: 49.3 },
  { iran: 6, diameter: 16.5, circumference: 51.8 },
  { iran: 7, diameter: 17.3, circumference: 54.4 },
  { iran: 8, diameter: 18.1, circumference: 56.9 },
  { iran: 9, diameter: 18.9, circumference: 59.4 },
  { iran: 10, diameter: 19.7, circumference: 61.9 },
  { iran: 11, diameter: 20.6, circumference: 64.7 },
  { iran: 12, diameter: 21.4, circumference: 67.2 },
  { iran: 13, diameter: 22.2, circumference: 69.7 },
  { iran: 14, diameter: 23.0, circumference: 72.3 },
  { iran: 15, diameter: 23.8, circumference: 74.8 },
];

const normalizeNumber = (value: string) => value
  .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
  .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
  .replace(/[٬]/g, '')
  .replace(/[٫،]/g, '.')
  .replace(/,/g, '.');

const formatNumber = (value: number, digits = 1) => new Intl.NumberFormat('fa-IR', {
  minimumFractionDigits: 0,
  maximumFractionDigits: digits,
}).format(value);


const RingShowcase = () => {
  const [rotation, setRotation] = useState(0);
  const [tilt, setTilt] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [returning, setReturning] = useState(false);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const down = (e: React.PointerEvent<HTMLDivElement>) => { if (timer.current) clearTimeout(timer.current); pointer.current = { x: e.clientX, y: e.clientY }; setReturning(false); setDragging(true); e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e: React.PointerEvent<HTMLDivElement>) => { if (!dragging || !pointer.current) return; const dx = e.clientX - pointer.current.x; const dy = e.clientY - pointer.current.y; pointer.current = { x: e.clientX, y: e.clientY }; setRotation(v => v + dx * .8); setTilt(v => Math.max(-28, Math.min(28, v - dy * .45))); };
  const up = () => { if (!dragging) return; pointer.current = null; setDragging(false); setReturning(true); setRotation(0); setTilt(0); timer.current = setTimeout(() => setReturning(false), 950); };
  return <div className="maleka-ring-showcase-card" dir="rtl">
    <div className="maleka-ring-copy"><span>جزئیات ظریف، در نمایی متفاوت</span><h2>درخشش بی‌زمان نقره</h2><p>برای مشاهده جزئیات، حلقه را با ماوس یا انگشت بچرخان.</p><small>برای چرخاندن، لمس کن و بکش</small></div>
    <div className={"maleka-ring-drag-area" + (dragging ? " dragging" : "")} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} style={{ touchAction: "none" }} aria-label="حلقه نقره‌ای با تک‌نگین؛ برای چرخاندن لمس کنید و بکشید">
      <div className={"maleka-ring-illustration" + (dragging ? " paused" : "") + (returning ? " returning" : "")} style={dragging ? { transform: "perspective(900px) rotateX(" + tilt + "deg) rotateY(" + rotation + "deg)" } : returning ? { transform: "perspective(900px) rotateX(0deg) rotateY(0deg)" } : undefined}>
        <svg viewBox="0 0 420 340" role="presentation"><defs><linearGradient id="ringSilver" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".25" stopColor="#8b98a4"/><stop offset=".45" stopColor="#f8fbff"/><stop offset=".7" stopColor="#7b8792"/><stop offset="1" stopColor="#eef2f5"/></linearGradient><linearGradient id="ringStone" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".45" stopColor="#d7efff"/><stop offset=".75" stopColor="#829eb7"/><stop offset="1" stopColor="#fff"/></linearGradient></defs>
          <ellipse cx="210" cy="275" rx="130" ry="24" fill="#000" opacity=".18"/><ellipse cx="210" cy="198" rx="126" ry="75" fill="none" stroke="#39434d" strokeWidth="31"/><ellipse cx="210" cy="190" rx="126" ry="75" fill="none" stroke="url(#ringSilver)" strokeWidth="27"/><ellipse cx="210" cy="184" rx="126" ry="75" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2"/>
          <path d="M191 132V105Q210 88 229 105V132" fill="none" stroke="url(#ringSilver)" strokeWidth="8"/><path d="M210 42L243 70 235 105 210 123 185 105 177 70Z" fill="url(#ringStone)" stroke="#fff" strokeWidth="2"/><path d="M210 42V123M177 70H243M185 105H235M177 70L210 86 243 70M185 105L210 86 235 105" fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="1.5"/><path d="M184 66Q178 53 187 49M236 66Q242 53 233 49" fill="none" stroke="#f8fbff" strokeWidth="5" strokeLinecap="round"/></svg>
      </div><span className="maleka-ring-degree">۳۶۰°</span>
    </div>
  </div>;
};

const SizeGuide = () => {
  const [measureMode, setMeasureMode] = useState<'circumference' | 'diameter'>('circumference');
  const [measurement, setMeasurement] = useState('');
  const [result, setResult] = useState<{ size: RingSize } | null>(null);
  const [error, setError] = useState('');

  const calculateRingSize = () => {
    const value = Number(normalizeNumber(measurement));
    const min = measureMode === 'circumference' ? 46.9 : 14.9;
    const max = measureMode === 'circumference' ? 74.8 : 23.8;

    if (!Number.isFinite(value) || value < min || value > max) {
      setResult(null);
      setError(measureMode === 'circumference'
        ? 'اندازه دور انگشت باید بین ۴۶٫۹ تا ۷۴٫۸ میلی‌متر باشد.'
        : 'قطر داخلی باید بین ۱۴٫۹ تا ۲۳٫۸ میلی‌متر باشد.');
      return;
    }

    const circumference = measureMode === 'diameter' ? value * Math.PI : value;
    const closest = ringSizes.reduce((best, current) =>
      Math.abs(current.circumference - circumference) < Math.abs(best.circumference - circumference) ? current : best
    );
    setResult({ size: closest });
    setError('');
  };

  const placeholder = measureMode === 'circumference' ? 'مثلاً ۵۴٫۴' : 'مثلاً ۱۷٫۳';
  const unit = measureMode === 'circumference' ? 'محیط دور انگشت (میلی‌متر)' : 'قطر داخلی انگشتر (میلی‌متر)';

  return (
    <main className="maleka-size-guide min-h-screen bg-[#0a0f14]" dir="rtl">
      <section className="maleka-category-hero relative min-h-[34vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#18222b] via-[#0d1217] to-black" />
        <div className="relative z-10 text-center px-4 py-16 md:py-20">
          <CircleDot className="w-14 h-14 text-[#C5D0D9] mx-auto mb-4" />
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">راهنمای سایز انگشتر و حلقه</h1>
          <p className="text-base md:text-xl text-gray-300 leading-8">اندازه انگشتت را پیدا کن و سایز مناسب حلقه‌ات را انتخاب کن.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 pt-10 pb-2">
        <RingShowcase />
      </section>
      <section className="container mx-auto px-4 py-10 md:py-14">
        <Card className="bg-white/5 border-[#aebbc6]/20 max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle className="text-white text-center text-2xl">محاسبه‌گر سایز انگشتر</CardTitle>
            <p className="text-center text-sm text-white/60 leading-7">
              یکی از دو روش اندازه‌گیری را انتخاب کن. نتیجه بر اساس شماره‌گذاری رایج سایز انگشتر در بازار ایران نمایش داده می‌شود.
            </p>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-2 gap-2">
              <Button type="button" variant={measureMode === 'circumference' ? 'default' : 'outline'} onClick={() => { setMeasureMode('circumference'); setMeasurement(''); setResult(null); setError(''); }} className={measureMode === 'circumference' ? 'bg-[#53616c] text-white' : 'border-white/20 text-white'}>
                اندازه دور انگشت
              </Button>
              <Button type="button" variant={measureMode === 'diameter' ? 'default' : 'outline'} onClick={() => { setMeasureMode('diameter'); setMeasurement(''); setResult(null); setError(''); }} className={measureMode === 'diameter' ? 'bg-[#53616c] text-white' : 'border-white/20 text-white'}>
                قطر انگشتر مناسب
              </Button>
            </div>

            <div>
              <Label htmlFor="ring-measurement" className="text-white">{unit}</Label>
              <Input
                id="ring-measurement"
                type="text"
                inputMode="decimal"
                value={measurement}
                onChange={(event) => { setMeasurement(event.target.value); setResult(null); setError(''); }}
                placeholder={placeholder}
                className="mt-2 bg-white/5 border-[#aebbc6]/25 text-white text-lg"
              />
              <p className="text-xs text-white/45 mt-2 leading-6">
                {measureMode === 'circumference'
                  ? 'یک نوار کاغذی باریک دور انگشت بپیچ، محل اتصال را علامت بزن و طول آن را با خط‌کش میلی‌متری بخوان.'
                  : 'قطر فضای داخلی یک انگشتر که اندازه انگشتت است را از وسط حلقه، لبه داخلی تا لبه داخلی، اندازه بگیر.'}
              </p>
            </div>

            <Button onClick={calculateRingSize} className="w-full bg-[#53616c] hover:bg-[#657582] text-white" disabled={!measurement.trim()}>
              محاسبه سایز انگشتر
            </Button>

            {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
            {result && (
              <div aria-live="polite" className="text-center p-5 md:p-6 bg-[#aebbc6]/10 border border-[#aebbc6]/25 rounded-xl space-y-2">
                <p className="text-white/65">سایز پیشنهادی انگشتر</p>
                <p className="text-5xl font-bold text-[#e2e8ed]">{formatNumber(result.size.iran, 0)}</p>
                <div className="grid grid-cols-2 gap-3 pt-3">
                  <div className="rounded-lg bg-black/20 p-3">
                    <p className="text-xs text-white/50">قطر داخلی</p>
                    <p className="text-white font-semibold">{formatNumber(result.size.diameter)} میلی‌متر</p>
                  </div>
                  <div className="rounded-lg bg-black/20 p-3">
                    <p className="text-xs text-white/50">محیط داخلی / معادل اروپایی</p>
                    <p className="text-white font-semibold">{formatNumber(result.size.circumference)} میلی‌متر</p>
                  </div>
                </div>
                <p className="text-xs text-white/50 leading-6 pt-2">
                  این نزدیک‌ترین سایز به اندازه واردشده است. اگر بین دو سایز هستی، اندازه بزرگ‌تر را هم امتحان کن.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      <section className="container mx-auto px-4 pb-12 md:pb-16">
        <Card className="bg-white/5 border-[#aebbc6]/20">
          <CardHeader>
            <CardTitle className="text-white text-2xl">جدول سایز انگشتر در ایران</CardTitle>
            <p className="text-sm text-white/60 leading-7">
              شماره سایز رایج بازار ایران در کنار قطر داخلی و محیط داخلی حلقه. اعداد محیط و قطر بر حسب میلی‌متر هستند؛ معادل اروپایی بر پایه محیط داخلی نمایش داده شده است.
            </p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] text-right">
                <thead>
                  <tr className="border-b border-[#aebbc6]/25 text-[#dce4ea]">
                    <th className="p-3">سایز ایران</th>
                    <th className="p-3">قطر داخلی</th>
                    <th className="p-3">محیط داخلی</th>
                    <th className="p-3">معادل اروپا</th>
                  </tr>
                </thead>
                <tbody>
                  {ringSizes.map((size) => (
                    <tr key={size.iran} className="border-b border-white/5 text-white/75 hover:bg-white/5">
                      <td className="p-3 font-semibold">{formatNumber(size.iran, 0)}</td>
                      <td className="p-3">{formatNumber(size.diameter)}</td>
                      <td className="p-3">{formatNumber(size.circumference)}</td>
                      <td className="p-3">{formatNumber(Math.round(size.circumference), 0)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-white/45 leading-7 mt-4">
              شماره‌گذاری ممکن است بین سازندگان کمی تفاوت داشته باشد. برای سفارش اینترنتی، سایز درج‌شده در مشخصات همان محصول یا تأیید فروشنده را ملاک نهایی قرار بده.
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">چطور سایز انگشتر را درست اندازه بگیریم؟</h2>
        <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          <Card className="bg-white/5 border-[#aebbc6]/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2"><Fingerprint className="w-5 h-5 text-[#C5D0D9]" /> روش اول: اندازه دور انگشت</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3 text-white/65 text-sm leading-7 list-decimal pr-5">
                <li>نوار کاغذی باریک و غیرکشسان را دور پایه انگشت موردنظر بپیچ.</li>
                <li>نوار باید راحت باشد؛ نه آن‌قدر سفت که پوست را فشار دهد و نه آن‌قدر آزاد که بلغزد.</li>
                <li>محل تلاقی دو سر را علامت بزن و طول نوار را با خط‌کش میلی‌متری بخوان.</li>
                <li>اگر بند انگشت از پایه پهن‌تر است، مطمئن شو حلقه به‌آسانی از بند عبور می‌کند.</li>
              </ol>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-[#aebbc6]/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2"><Ruler className="w-5 h-5 text-[#C5D0D9]" /> روش دوم: اندازه قطر حلقه</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3 text-white/65 text-sm leading-7 list-decimal pr-5">
                <li>یک انگشتر که در همان انگشت راحت است انتخاب کن.</li>
                <li>فقط فضای خالی داخل حلقه را از یک لبه داخلی تا لبه داخلی مقابل اندازه بگیر.</li>
                <li>ضخامت فلز یا پهنای بیرونی انگشتر را وارد اندازه نکن.</li>
                <li>عدد را بر حسب میلی‌متر در محاسبه‌گر وارد کن.</li>
              </ol>
            </CardContent>
          </Card>
        </div>
        <div className="max-w-5xl mx-auto mt-5 rounded-xl border border-[#aebbc6]/20 bg-white/[0.035] p-4 flex gap-3 items-start">
          <Info className="w-5 h-5 text-[#C5D0D9] shrink-0 mt-1" />
          <p className="text-sm text-white/60 leading-7">
            برای نتیجه بهتر، اندازه‌گیری را در دمای معمولی و ترجیحاً پایان روز انجام بده و دو تا سه بار تکرار کن. انگشت در سرما کوچک‌تر و در گرما یا پس از فعالیت ممکن است متورم‌تر باشد. حلقه‌های پهن معمولاً تنگ‌تر احساس می‌شوند و ممکن است به سایز بزرگ‌تری نیاز داشته باشند.
          </p>
        </div>
      </section>
    </main>
  );
};

export default SizeGuide;
