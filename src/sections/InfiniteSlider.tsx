import { Link } from 'react-router-dom';
import { products, formatPrice } from '@/data/products';

const categoryLabels: Record<string, string> = {
  necklaces: 'گردنبند', earrings: 'گوشواره', rings: 'انگشتر', bracelets: 'دستبند'
};

const featuredProducts = products.filter((product) => product.tags.includes('silver925')).slice(0, 8);

const InfiniteSlider = () => (
  <section className="maleka-featured-section relative w-full max-w-full overflow-hidden py-16 sm:py-20">
    <div className="section-padding mb-10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
        <div>
          <span className="block text-[#D4AF37] text-sm mb-2">منتخب نقره ملکا</span>
          <h2 className="text-3xl sm:text-4xl font-bold"><span className="gold-gradient">انتخاب‌های ویژه</span></h2>
          <p className="mt-3 max-w-2xl text-xs sm:text-sm leading-7 text-white/55">
            مجموعه‌ای از زیورآلات نقره ۹۲۵؛ قیمت‌ها نمونه و برآوردی‌اند و پیش از سفارش باید با وزن و موجودی واقعی تطبیق داده شوند.
          </p>
        </div>
        <Link to="/collections" className="text-[#D4AF37] hover:text-white transition-colors whitespace-nowrap">مشاهده همه محصولات ←</Link>
      </div>
    </div>

    {featuredProducts.length > 0 ? (
      <div className="maleka-marquee" dir="ltr">
        <div className="maleka-marquee-track">
          {[0, 1].map((setIndex) => (
            <div className="maleka-marquee-set" key={setIndex}>
              {featuredProducts.map((product) => (
                <Link
                  key={`${setIndex}-${product.id}`}
                  to={`/product/${product.id}`}
                  aria-label={`مشاهده ${product.name}`}
                  className="maleka-marquee-card group luxury-card"
                  draggable={false}
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      loading="lazy"
                      draggable={false}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = '/images/hero-bg.jpg';
                      }}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 rounded-full border border-[#D4AF37]/35 bg-black/55 px-3 py-1 text-[10px] text-[#E8D18F]">نقره ۹۲۵</span>
                    <div className="absolute bottom-0 inset-x-0 p-4 text-right">
                      <p className="text-xs text-white/55 mb-1">{categoryLabels[product.category] || 'زیورآلات'}</p>
                      <h3 className="text-sm sm:text-base font-semibold leading-7 text-white line-clamp-2">{product.name}</h3>
                      <p className="mt-2 text-sm font-bold text-[#E8C96F]">{formatPrice(product.price)}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    ) : (
      <p className="section-padding text-white/50">محصولی برای نمایش در این بخش ثبت نشده است.</p>
    )}
  </section>
);

export default InfiniteSlider;
