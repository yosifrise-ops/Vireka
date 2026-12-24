import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Heart, ShoppingBag, TrendingUp } from 'lucide-react';
import { products, formatPrice } from '@/data/products';
import { useStore } from '@/store/useStore';

gsap.registerPlugin(ScrollTrigger);

const categoryLabels: Record<string, string> = { necklaces: 'گردنبند', earrings: 'گوشواره', rings: 'انگشتر', bracelets: 'دستبند', sets: 'نیم‌ست', kids: 'زیورآلات کودک' };

const Bestsellers = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  // Get first 3 products as bestsellers
  const bestsellers = products.filter(product => product.isNew).slice(0, 3);
  const { addToWishlist, removeFromWishlist, isInWishlist, addToCart, user } = useStore();

  useEffect(() => {
    const root = sectionRef.current;
    const grid = productsRef.current;
    if (!root || !grid) return;
    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.bestseller-card'));
    const heading = root.querySelector<HTMLElement>('.maleka-section-title');
    const kicker = root.querySelector<HTMLElement>('.maleka-section-kicker');
    const rule = root.querySelector<HTMLElement>('.maleka-section-rule');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.set([kicker, heading, rule, ...cards].filter(Boolean), { clearProps: 'all' });
    if (reduceMotion || !cards.length || !ScrollTrigger) return;
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 78%', once: true, invalidateOnRefresh: true } });
      if (kicker) intro.fromTo(kicker, { autoAlpha: 0, x: 22 }, { autoAlpha: 1, x: 0, duration: .65, ease: 'power2.out' });
      if (heading) intro.fromTo(heading, { autoAlpha: 0, y: 26, filter: 'blur(8px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: .9, ease: 'power3.out' }, '-=.35');
      if (rule) intro.fromTo(rule, { scaleX: .1, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: .7, ease: 'power2.out' }, '-=.5');
      intro.fromTo(cards, { autoAlpha: 0, x: -54, y: 26, rotateY: 7, scale: .97 }, { autoAlpha: 1, x: 0, y: 0, rotateY: 0, scale: 1, duration: 1, stagger: .18, ease: 'power3.out', clearProps: 'transform,opacity,visibility' }, '-=.3');
    }, root);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, []);

  const handleWishlistClick = (e: React.MouseEvent, product: typeof bestsellers[0]) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      toast.success('از علاقه‌مندی‌ها حذف شد');
    } else {
      if (!user?.id) {
        toast.error('برای افزودن به علاقه‌مندی‌ها وارد حساب شوید');
        navigate('/login');
        return;
      }
      if (addToWishlist(product)) {
        toast.success('به علاقه‌مندی‌ها افزوده شد');
      }
    }
  };

  const handleQuickAdd = (e: React.MouseEvent, product: typeof bestsellers[0]) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <section ref={sectionRef} className="py-24 bg-[#050505] maleka-bestsellers-section">
      <div className="section-padding">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4 maleka-section-kicker">
              <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-[#D4AF37] text-sm uppercase tracking-wider">
                محبوب‌ترین
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-['Playfair_Display'] maleka-section-title">
              <span className="maleka-bestsellers-gradient">پرفروش‌ترین‌ها</span>
            </h2><span className="maleka-section-rule" aria-hidden="true" />
          </div>
          <Link
            to="/collections"
            className="text-[#D4AF37] hover:text-white transition-colors flex items-center gap-2 group"
          >
            مشاهده همه محصولات
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {/* شبکه محصولات - چیدمان ویژه */}
        <div ref={productsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* محصول ویژه (نخستین) */}
          {bestsellers[0] && (
            <Link
              to={`/product/${bestsellers[0].id}`}
              className="bestseller-card group lg:row-span-2"
            >
              <div className="luxury-card overflow-hidden h-full">
                <div className="relative h-full min-h-[500px] overflow-hidden">
                  <img
                    src={bestsellers[0].images[0]}
                    onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = '/images/hero-bg.jpg'; }}
                    alt={bestsellers[0].name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/30 to-transparent" />
                  
                  {/* Badges */}
                  <div className="absolute top-6 left-6 flex flex-col gap-2">
                    <span className="px-4 py-2 bg-[#D4AF37] text-black text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                      <TrendingUp className="w-4 h-4" />
                      محبوب
                    </span>
                    {bestsellers[0].originalPrice && (
                      <span className="maleka-photo-badge px-4 py-2 bg-red-500 text-white text-sm font-bold uppercase tracking-wider">
                        تخفیف
                      </span>
                    )}
                  </div>

                  {/* Quick Actions */}
                  <div className="maleka-photo-controls absolute top-6 right-6 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={(e) => handleWishlistClick(e, bestsellers[0])}
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                        isInWishlist(bestsellers[0].id)
                          ? 'bg-red-500 text-white'
                          : 'bg-white/10 backdrop-blur-sm text-white hover:bg-[#D4AF37] hover:text-black'
                      }`}
                    >
                      <Heart className={`w-6 h-6 ${isInWishlist(bestsellers[0].id) ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={(e) => handleQuickAdd(e, bestsellers[0])}
                      className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-[#D4AF37] hover:text-black flex items-center justify-center transition-all"
                    >
                      <ShoppingBag className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="maleka-photo-content absolute bottom-0 left-0 right-0 p-8">
                    <p className="text-white/50 text-sm uppercase tracking-wider mb-2">
                      {categoryLabels[bestsellers[0].category] || 'زیورآلات'}
                    </p>
                    <h3 className="text-white font-bold text-2xl md:text-3xl mb-4 group-hover:text-[#D4AF37] transition-colors">
                      {bestsellers[0].name}
                    </h3>
                    <div className="flex items-baseline gap-3">
                      <span className="text-[#D4AF37] font-bold text-2xl">
                        {formatPrice(bestsellers[0].price)}
                      </span>
                      {bestsellers[0].originalPrice && (
                        <span className="text-white/40 text-lg line-through">
                          {formatPrice(bestsellers[0].originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          )}

          {/* Other Bestsellers */}
          {bestsellers.slice(1, 3).map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="bestseller-card group"
            >
              <div className="luxury-card overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={product.images[0]}
                    onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = '/images/hero-bg.jpg'; }}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-70" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 text-black text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      محبوب
                    </span>
                  </div>

                  {/* Quick Actions */}
                  <div className="maleka-photo-controls absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={(e) => handleWishlistClick(e, product)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        isInWishlist(product.id)
                          ? 'bg-red-500 text-white'
                          : 'bg-white/10 backdrop-blur-sm text-white hover:bg-[#D4AF37] hover:text-black'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={(e) => handleQuickAdd(e, product)}
                      className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-[#D4AF37] hover:text-black flex items-center justify-center transition-all"
                    >
                      <ShoppingBag className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="maleka-photo-content absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                      {categoryLabels[product.category] || 'زیورآلات'}
                    </p>
                    <h3 className="text-[#D4AF37] font-semibold text-lg mb-2 group-hover:text-[#E5C048] transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-[#D4AF37] font-bold">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;
