import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { getProductById } from '@/data/products';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import GoldScrollThreads from '@/components/GoldScrollThreads';
const Home = lazy(() => import('@/pages/Home'));
const Shop = lazy(() => import('@/pages/Shop'));
const ProductDetail = lazy(() => import('@/pages/ProductDetail'));
const About = lazy(() => import('@/pages/About'));
const Contact = lazy(() => import('@/pages/Contact'));
const Hampers = lazy(() => import('@/pages/Hampers'));
const Login = lazy(() => import('@/pages/Login'));
const Signup = lazy(() => import('@/pages/Signup'));
const Cart = lazy(() => import('@/pages/Cart'));
const Checkout = lazy(() => import('@/pages/Checkout'));
const OrderConfirmation = lazy(() => import('@/pages/OrderConfirmation'));
const OrderTracking = lazy(() => import('@/pages/OrderTracking'));
const Wishlist = lazy(() => import('@/pages/Wishlist'));
const Profile = lazy(() => import('@/pages/Profile'));
const AdminDashboard = lazy(() => import('@/pages/AdminDashboard'));
const Careers = lazy(() => import('@/pages/Careers'));
const Press = lazy(() => import('@/pages/Press'));
const FAQs = lazy(() => import('@/pages/FAQs'));
const Shipping = lazy(() => import('@/pages/Shipping'));
const Returns = lazy(() => import('@/pages/Returns'));
const SizeGuide = lazy(() => import('@/pages/SizeGuide'));
const CareGuide = lazy(() => import('@/pages/CareGuide'));
const Necklaces = lazy(() => import('@/pages/Necklaces'));
const Earrings = lazy(() => import('@/pages/Earrings'));
const Rings = lazy(() => import('@/pages/Rings'));
const Bracelets = lazy(() => import('@/pages/Bracelets'));
const BridalSets = lazy(() => import('@/pages/BridalSets'));


const SITE_ORIGIN = 'https://malekasilver.pages.dev';

const publicPageMeta: Record<string, { title: string; description: string }> = {
  '/': { title: 'ملکا | خرید زیورآلات نقره ۹۲۵، شمش و ساچمه نقره', description: 'فروشگاه ملکا؛ آشنایی و انتخاب زیورآلات نقره ۹۲۵، گردنبند، انگشتر، دستبند، گوشواره، شمش و ساچمه نقره.' },
  '/collections': { title: 'فروشگاه نقره ملکا | زیورآلات نقره ۹۲۵', description: 'مجموعه محصولات نقره ملکا را بررسی کنید؛ از انگشتر و گردنبند تا دستبند، گوشواره و سرویس‌های نقره.' },
  '/necklaces': { title: 'خرید گردنبند نقره ۹۲۵ | ملکا', description: 'مدل‌های گردنبند و زنجیر نقره را در فروشگاه ملکا بررسی کنید و برای انتخاب آگاهانه مشخصات هر محصول را بخوانید.' },
  '/earrings': { title: 'خرید گوشواره نقره ۹۲۵ | ملکا', description: 'مجموعه گوشواره‌های نقره ملکا؛ بررسی مدل‌ها، طراحی‌ها و مشخصات پیش از انتخاب و خرید.' },
  '/rings': { title: 'خرید انگشتر نقره | ملکا', description: 'مدل‌های انگشتر نقره ملکا را ببینید و برای انتخاب سایز مناسب از راهنمای سایز انگشتر استفاده کنید.' },
  '/bracelets': { title: 'خرید دستبند و پابند نقره | ملکا', description: 'انواع دستبند و پابند نقره را در مجموعه ملکا بررسی کنید؛ از مدل‌های ظریف تا طراحی‌های روزمره.' },
  '/bridal-sets': { title: 'سرویس و نیم‌ست نقره | ملکا', description: 'مجموعه سرویس‌ها و نیم‌ست‌های نقره ملکا برای هدیه و مناسبت‌های ویژه.' },
  '/about': { title: 'درباره ملکا | فروشگاه زیورآلات نقره', description: 'با داستان، ارزش‌ها و حوزه فعالیت ملکا در زمینه زیورآلات نقره ۹۲۵، ساچمه و شمش نقره آشنا شوید.' },
  '/contact': { title: 'تماس با ملکا | پشتیبانی و مشاوره خرید نقره', description: 'راه‌های ارتباط با ملکا برای دریافت راهنمایی درباره محصولات نقره، سفارش‌ها و پشتیبانی مشتریان.' },
  '/faqs': { title: 'پرسش‌های متداول خرید نقره | ملکا', description: 'پاسخ پرسش‌های متداول درباره انتخاب محصولات، سفارش، ارسال، بازگشت کالا و نگهداری زیورآلات نقره.' },
  '/shipping': { title: 'شرایط ارسال سفارش‌ها | ملکا', description: 'اطلاعات و شرایط ارسال سفارش‌های فروشگاه ملکا را پیش از ثبت خرید مطالعه کنید.' },
  '/returns': { title: 'شرایط بازگشت و تعویض کالا | ملکا', description: 'شرایط بازگشت و تعویض سفارش‌ها در فروشگاه ملکا را پیش از خرید بررسی کنید.' },
  '/size-guide': { title: 'راهنمای سایز انگشتر | ملکا', description: 'راهنمای انتخاب و اندازه‌گیری سایز انگشتر برای خرید آگاهانه زیورآلات نقره.' },
  '/care-guide': { title: 'راهنمای نگهداری زیورآلات نقره | ملکا', description: 'روش‌های اصولی تمیزکردن، نگهداری و افزایش دوام زیورآلات نقره را در راهنمای ملکا بخوانید.' },
  '/hampers': { title: 'پیشنهادهای هدیه | ملکا', description: 'پیشنهادهای ملکا برای انتخاب هدیه و محصولات مناسب مناسبت‌های مختلف.' },
  '/careers': { title: 'فرصت‌های همکاری با ملکا', description: 'اطلاعات همکاری و فرصت‌های شغلی در مجموعه ملکا.' },
  '/press': { title: 'رسانه و اخبار ملکا', description: 'اطلاعات رسانه‌ای و مطالب منتشرشده درباره برند ملکا.' }
};

const privatePagePrefixes = ['/login', '/signup', '/cart', '/checkout', '/profile', '/orders', '/wishlist', '/admin', '/order-confirmation', '/track-order'];

function SeoManager() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    const isPrivatePage = privatePagePrefixes.some((prefix) => path === prefix || path.startsWith(prefix + '/'));
    const isProductPage = path.startsWith('/product/');
    let title = 'ملکا | زیورآلات نقره';
    let description = 'فروشگاه ملکا؛ بررسی زیورآلات نقره و محصولات مرتبط با نقره.';
    let indexable = false;

    const routeMeta = publicPageMeta[path];
    if (routeMeta && !isPrivatePage) {
      title = routeMeta.title;
      description = routeMeta.description;
      indexable = true;
    }

    if (isProductPage) {
      const productId = decodeURIComponent(path.slice('/product/'.length));
      const product = getProductById(productId);
      title = product ? product.name + ' | ملکا' : 'محصول پیدا نشد | ملکا';
      description = product
        ? (product.description || 'مشخصات محصول را در فروشگاه ملکا بررسی کنید.').slice(0, 300)
        : 'محصول موردنظر در فروشگاه ملکا پیدا نشد.';
      // Product data and prices in the current repository are provisional; do not index until verified.
      indexable = false;
    }

    if (isPrivatePage) {
      title = 'حساب کاربری و سفارش‌ها | ملکا';
      description = 'مدیریت حساب کاربری، سفارش‌ها و علاقه‌مندی‌ها در فروشگاه ملکا.';
      indexable = false;
    } else if (!routeMeta && !isProductPage) {
      title = 'صفحه پیدا نشد | ملکا';
      description = 'صفحه موردنظر در وب‌سایت ملکا در دسترس نیست.';
      indexable = false;
    }

    if (path === '/collections' && location.search.length > 0) indexable = false;

    document.title = title;
    const setMeta = (attribute: 'name' | 'property', key: string, value: string) => {
      let node = document.head.querySelector<HTMLMetaElement>('meta[' + attribute + '="' + key + '"]');
      if (!node) {
        node = document.createElement('meta');
        node.setAttribute(attribute, key);
        document.head.appendChild(node);
      }
      node.setAttribute('content', value);
    };

    setMeta('name', 'description', description);
    setMeta('name', 'robots', indexable ? 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1' : 'noindex,follow');
    setMeta('name', 'googlebot', indexable ? 'index,follow,max-image-preview:large' : 'noindex,follow');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', SITE_ORIGIN + path);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:locale', 'fa_IR');
    setMeta('property', 'og:site_name', 'ملکا');
    setMeta('name', 'twitter:card', 'summary');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    const canonicalUrl = SITE_ORIGIN + path;
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [location.pathname, location.search]);

  return null;
}

function App() {
  return (
    <Router>
      <SeoManager />
      <div className="min-h-screen luxury-site-shell">
        <GoldScrollThreads />
        <Navigation />
        <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center text-[#C5D0D9]">در حال بارگذاری صفحه...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/hampers" element={<Hampers />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />
          <Route path="/track-order/:orderId" element={<OrderTracking />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/orders" element={<Profile />} />
          <Route path="/admin" element={<AdminDashboard />} />
          {/* Company Pages */}
          <Route path="/careers" element={<Careers />} />
          <Route path="/press" element={<Press />} />
          {/* Support Pages */}
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/size-guide" element={<SizeGuide />} />
          <Route path="/care-guide" element={<CareGuide />} />
          {/* Category Pages */}
          <Route path="/necklaces" element={<Necklaces />} />
          <Route path="/earrings" element={<Earrings />} />
          <Route path="/rings" element={<Rings />} />
          <Route path="/bracelets" element={<Bracelets />} />
          <Route path="/bridal-sets" element={<BridalSets />} />
        </Routes>
        </Suspense>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
