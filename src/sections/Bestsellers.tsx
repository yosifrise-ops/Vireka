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
    const section = sectionRef.current;
    const container = productsRef.current;
    if (!section || !container) return;

    // Respect accessibility preferences without leaving cards in a hidden state.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(container.querySelectorAll('.bestseller-card'), { clearProps: 'all' });
      return;
    }

    const ctx = gsap.context(() => {
      const cards = container.querySelectorAll('.bestseller-card');
      const heading = section.querySelector('.maleka-bestsellers-heading');

      // Animate only when the section enters the viewport. immediateRender:false
      // prevents cards from remaining transparent if a browser delays trigger setup.
      if (heading) {
        gsap.fromTo(heading,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1, y: 0, duration: .7, ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (cards.length) {
        gsap.fromTo(cards,
          { autoAlpha: 0, y: 42, x: -18 },
          {
            autoAlpha: 1, y: 0, x: 0,
            duration: .78,
            stagger: .13,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              toggleActions: 'play none none reverse',
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, section);

    // Refresh after layout has settled so earlier/lazy-loaded sections do not
    // leave the trigger at a stale scroll position.
    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    const handlePageShow = () => ScrollTrigger.refresh();
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      window.removeEventListener('pageshow', handlePageShow);
      ctx.revert();
      // Defensive cleanup: never leave content hidden after route changes.
      gsap.set(container.querySelectorAll('.bestseller-card'), { clearProps: 'all' });
      if (heading) gsap.set(heading, { clearProps: 'all' });
    };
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
    <section ref={sectionRef} className="py-24 bg-[#050505]">
      <div className="section-padding">
        {/* Header */}
        <div className="maleka-bestsellers-heading flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-[#D4AF37] text-sm uppercase tracking-wider">
                محبوب‌ترین
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-['Playfair_Display']">
              <span className="text-white">پرفروش</span>
              <span className="gold-gradient">ترین‌ها</span>
            </h2>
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
