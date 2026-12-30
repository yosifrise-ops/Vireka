import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { 
  Filter, 
  Grid3X3, 
  LayoutList, 
  ChevronDown, 
  Heart, 
  ShoppingBag,
  SlidersHorizontal
} from 'lucide-react';
import { products, categories, formatPrice } from '@/data/products';
import CategoryHero from '@/components/CategoryHero';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const priceFilterMax = Math.ceil(Math.max(...products.map((product) => product.price), 0) / 500000) * 500000;

const ageGroupLabels: Record<string, string> = { kids: 'کودکان', teenage: 'نوجوانان', women: 'بانوان' };

const categoryLabels: Record<string, string> = { necklaces: 'گردنبند', earrings: 'گوشواره', rings: 'انگشتر', bracelets: 'دستبند', sets: 'نیم‌ست', kids: 'حرز و ساعت نقره', 'silver-bars': 'شمش و ساچمه نقره' };

const Shop = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const { addToWishlist, removeFromWishlist, isInWishlist, addToCart, user } = useStore();

  // Filter states
  const [selectedدسته‌بندی‌ها, setSelectedدسته‌بندی‌ها] = useState<string[]>(
    searchParams.get('category') ? [searchParams.get('category')!] : []
  );

  // Keep the active category in sync when navigating between category links
  // without unmounting the Shop route (e.g. kids <-> silver-bars).
  useEffect(() => {
    const categoryFromUrl = searchParams.get('category');
    setSelectedدسته‌بندی‌ها(categoryFromUrl ? [categoryFromUrl] : []);
  }, [searchParams]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, priceFilterMax]);
  const [sortBy, setSortBy] = useState('featured');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<string[]>([]);
  const [selectedType, setSelectedType] = useState<string[]>([]);

  // Age groups and jewelry types for filtering

  const ageGroups = ['kids', 'teenage', 'women'];
  const jewelryTypes = ['imitation', 'real'];

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (selectedدسته‌بندی‌ها.length > 0) {
      result = result.filter(p => selectedدسته‌بندی‌ها.includes(p.category));
    }

    // Age group filter
    if (selectedAgeGroup.length > 0) {
      result = result.filter(p => selectedAgeGroup.includes(p.ageGroup || ''));
    }

    // Jewelry type filter
    if (selectedType.length > 0) {
      result = result.filter(p => selectedType.includes(p.jewelryType || ''));
    }

    // Price filter
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        // پیشنهادی - no specific sort
        break;
    }

    return result;
  }, [selectedدسته‌بندی‌ها, selectedAgeGroup, selectedType, priceRange, sortBy]);



  const toggleCategory = (categoryId: string) => {
    setSelectedدسته‌بندی‌ها(prev =>
      prev.includes(categoryId)
        ? prev.filter(c => c !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleAgeGroup = (age: string) => {
    setSelectedAgeGroup(prev =>
      prev.includes(age)
        ? prev.filter(a => a !== age)
        : [...prev, age]
    );
  };

  const toggleType = (type: string) => {
    setSelectedType(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const clearفیلترها = () => {
    setSelectedدسته‌بندی‌ها([]);
    setSelectedAgeGroup([]);
    setSelectedType([]);
    setPriceRange([0, priceFilterMax]);
  };

  const renderFilterContent = () => (
    <div className="space-y-8">
      {/* محدوده قیمت */}
      <div>
        <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">محدوده قیمت</h4>
        <Slider
          value={priceRange}
          onValueChange={(value) => setPriceRange(value as [number, number])}
          max={priceFilterMax}
          step={1000}
          className="mb-4"
        />
        <div className="flex justify-between text-sm text-white/60">
          <span>{formatPrice(priceRange[0])}</span>
          <span>{formatPrice(priceRange[1])}</span>
        </div>
      </div>

      {/* دسته‌بندی‌ها */}
      <div>
        <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">دسته‌بندی‌ها</h4>
        <div className="space-y-3">
          {categories.map((category) => (
            <label key={category.id} className="flex min-w-0 items-center gap-3 cursor-pointer group">
              <Checkbox
                checked={selectedدسته‌بندی‌ها.includes(category.id)}
                onCheckedChange={() => toggleCategory(category.id)}
                className="border-[#D4AF37]/50 data-[state=checked]:bg-[#D4AF37] data-[state=checked]:border-[#D4AF37]"
              />
              <span className="min-w-0 flex-1 text-right leading-7 text-white/70 group-hover:text-[#D4AF37] transition-colors text-sm">
                {category.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* گروه سنی */}
      <div>
        <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">گروه سنی</h4>
        <div className="space-y-3">
          {ageGroups.map((age) => (
            <label key={ageGroupLabels[age] || age} className="flex items-center gap-3 cursor-pointer group">
              <Checkbox
                checked={selectedAgeGroup.includes(age)}
                onCheckedChange={() => toggleAgeGroup(age)}
                className="border-[#D4AF37]/50 data-[state=checked]:bg-[#D4AF37] data-[state=checked]:border-[#D4AF37]"
              />
              <span className="text-white/70 group-hover:text-[#D4AF37] transition-colors text-sm capitalize">
                {ageGroupLabels[age] || age}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* نوع زیورآلات */}
      <div>
        <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">نوع زیورآلات</h4>
        <div className="space-y-3">
          {jewelryTypes.map((type) => (
            <label key={type} className="flex items-center gap-3 cursor-pointer group">
              <Checkbox
                checked={selectedType.includes(type)}
                onCheckedChange={() => toggleType(type)}
                className="border-[#D4AF37]/50 data-[state=checked]:bg-[#D4AF37] data-[state=checked]:border-[#D4AF37]"
              />
              <span className="text-white/70 group-hover:text-[#D4AF37] transition-colors text-sm capitalize">
                {type === 'real' ? 'زیورآلات اصل (نقره و طلا)' : 'بدلیجات'}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* پاک‌کردن فیلترها */}
      <Button
        onClick={clearفیلترها}
        variant="outline"
        className="w-full border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black"
      >
        پاک‌کردن همه فیلترها
      </Button>
    </div>
  );

  return (
    <div className={`min-h-screen bg-[#0a0a0a] ${['kids', 'silver-bars'].includes(selectedدسته‌بندی‌ها[0]) ? 'pt-0' : 'pt-24'} pb-20`}>
      <div className="section-padding">
        {/* Category introduction uses the matching category photograph when a category is selected. */}
        {(() => {
          const activeCategory = categories.find((category) => category.id === selectedدسته‌بندی‌ها[0]);
          const descriptions: Record<string, string> = {
            necklaces: 'گردنبندها و آویزهای نقره؛ از طراحی‌های مینیمال روزمره تا مدل‌های چشم‌نواز.',
            earrings: 'گوشواره‌های ظریف و درخشان برای کامل‌کردن استایل‌های روزمره و رسمی.',
            rings: 'انگشترهای نقره با طراحی‌های متنوع؛ از مدل‌های ساده تا انتخاب‌های خاص.',
            bracelets: 'دستبندها و پابندهای نقره با طراحی‌های ظریف و ماندگار.',
            sets: 'ست‌ها و نیم‌ست‌های هماهنگ برای هدیه و مناسبت‌های ویژه.',
            kids: 'مجموعهٔ حرز و ساعت نقره با طراحی‌های ظریف؛ تصویر اختصاصی ساعت نقره در پس‌زمینهٔ این دسته قرار دارد.',
            'silver-bars': 'شمش و ساچمهٔ نقره؛ برای مشاهدهٔ مشخصات و استعلام موجودی این محصولات با ملکا در ارتباط باشید.'
          };
          return activeCategory ? (
            <CategoryHero
              image={activeCategory.image}
              title={activeCategory.name}
              description={descriptions[activeCategory.id] || 'مجموعه‌ای از زیورآلات منتخب ملکا.'}
              fullBleed
              position={activeCategory.id === 'kids' ? '72% top' : 'center top'}
            />
          ) : (
            <div className="mb-10">
              <h1 className="text-4xl md:text-5xl font-bold font-['Playfair_Display'] mb-4">
                <span className="text-white">مجموعه‌های </span>
                <span className="gold-gradient">ملکا</span>
              </h1>
              <p className="text-white/60 max-w-2xl">
                مجموعه‌ای از زیورآلات نقره و بدلیجات؛ از طرح‌های ظریف روزمره تا مدل‌های ویژه مراسم را ببینید.
              </p>
            </div>
          );
        })()}

        {/* محدوده قیمت Info */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="px-4 py-2 bg-[#050505] border border-[#1a1a1a] rounded-lg">
            <span className="text-white/60 text-sm">بدلیجات: </span>
            <span className="text-[#D4AF37] text-sm">{formatPrice(1000)} تا {formatPrice(40000)}</span>
          </div>
          <div className="px-4 py-2 bg-[#050505] border border-[#1a1a1a] rounded-lg">
            <span className="text-white/60 text-sm">زیورآلات اصل: </span>
            <span className="text-[#D4AF37] text-sm">{formatPrice(Math.min(...products.filter((product) => product.jewelryType === 'real').map((product) => product.price)))} تا {formatPrice(Math.max(...products.filter((product) => product.jewelryType === 'real').map((product) => product.price)))}</span>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 p-4 bg-[#050505] rounded-lg border border-[#1a1a1a]">
          <div className="flex items-center gap-4">
            {/* Mobile Filter */}
            <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  className="lg:hidden border-[#D4AF37]/50 text-[#D4AF37]"
                >
                  <SlidersHorizontal className="w-4 h-4 ms-2 me-0" />
                  فیلترها
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                dir="rtl"
                className="maleka-mobile-filter-sheet box-border w-[min(88vw,24rem)] max-w-[calc(100vw-0.75rem)] max-h-[100dvh] overflow-y-auto overscroll-contain touch-pan-y bg-[#0a0a0a] border-l border-[#1a1a1a] px-5 pt-[calc(1.25rem+env(safe-area-inset-top))] pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
              >
                <div className="mb-7 pr-9 text-right">
                  <h3 className="text-xl font-semibold leading-8 text-white">فیلترها</h3>
                  <p className="mt-1 text-xs leading-6 text-white/50">محصولات موردنظرت را دقیق‌تر پیدا کن</p>
                </div>
                <div className="min-w-0">
                  {renderFilterContent()}
                </div>
              </SheetContent>
            </Sheet>

            {/* Results Count */}
            <span className="text-white/60 text-sm">
              نمایش {new Intl.NumberFormat('fa-IR').format(filteredProducts.length)} محصول
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-[#1a1a1a] text-white px-4 py-2 pr-10 rounded-lg border border-[#2a2a2a] focus:outline-none focus:border-[#D4AF37] text-sm"
              >
                <option value="featured">پیشنهادی</option>
                <option value="newest">جدیدترین‌ها</option>
                <option value="price-low">قیمت: از کم به زیاد</option>
                <option value="price-high">قیمت: از زیاد به کم</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60 pointer-events-none" />
            </div>

            {/* View Mode */}
            <div className="hidden sm:flex items-center gap-1 bg-[#1a1a1a] rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-[#D4AF37] text-black' : 'text-white/60 hover:text-white'}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-[#D4AF37] text-black' : 'text-white/60 hover:text-white'}`}
              >
                <LayoutList className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar فیلترها - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <Filter className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="text-lg font-semibold text-white">فیلترها</h3>
              </div>
              {renderFilterContent()}
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-white/60 text-lg">{selectedدسته‌بندی‌ها[0] === 'silver-bars' ? 'برای استعلام موجودی و مشخصات شمش و ساچمه نقره با ما تماس بگیرید.' : 'محصولی با فیلترهای انتخاب‌شده پیدا نشد.'}</p>
                {selectedدسته‌بندی‌ها[0] === 'silver-bars' && (
                  <Link to="/contact" className="inline-flex mt-4 px-6 py-3 rounded-lg border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-colors">
                    تماس و استعلام موجودی
                  </Link>
                )}
                <Button
                  onClick={clearفیلترها}
                  variant="outline"
                  className="mt-4 border-[#D4AF37]/50 text-[#D4AF37]"
                >
                  پاک‌کردن فیلترها
                </Button>
              </div>
            ) : (
              <div className={`products-grid ${
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                  : 'flex flex-col gap-4'
              }`}>
                {filteredProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className={`product-item group ${
                      viewMode === 'list' ? 'flex gap-6 p-4' : ''
                    } luxury-card overflow-hidden`}
                  >
                    {/* Image */}
                    <div className={`relative overflow-hidden ${
                      viewMode === 'list' ? 'w-48 h-48 flex-shrink-0' : 'aspect-square'
                    }`}>
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
                      
                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1">
                        {product.isNew && (
                          <span className="px-2 py-1 bg-[#D4AF37] text-black text-xs font-bold uppercase">
                            جدید
                          </span>
                        )}
                        {product.jewelryType === 'real' && (
                          <span className="px-2 py-1 bg-green-500 text-white text-xs font-bold uppercase">
                            طلای اصل
                          </span>
                        )}
                        {product.originalPrice && (
                          <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold uppercase">
                            تخفیف
                          </span>
                        )}
                      </div>

                      {/* Quick Actions */}
                      <div className="maleka-photo-controls absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={(e) => {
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
                          }}
                          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                            isInWishlist(product.id)
                              ? 'bg-red-500 text-white'
                              : 'bg-white/10 backdrop-blur-sm text-white hover:bg-[#D4AF37] hover:text-black'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            addToCart(product, 1);
                          }}
                          className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-[#D4AF37] hover:text-black flex items-center justify-center transition-all"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Info */}
                    <div className={`p-4 ${viewMode === 'list' ? 'flex-1 flex flex-col justify-center' : ''}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-white/50 text-xs uppercase tracking-wider">
                          {categoryLabels[product.category] || 'زیورآلات'}
                        </p>
                        {product.ageGroup && (
                          <span className="px-2 py-0.5 bg-[#D4AF37]/20 text-[#D4AF37] text-[10px] uppercase rounded">
                            {product.ageGroup}
                          </span>
                        )}
                      </div>
                      <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                      {viewMode === 'list' && (
                        <p className="text-white/60 text-sm mb-4 line-clamp-2">
                          {product.description}
                        </p>
                      )}
                      <div className={`flex items-center ${viewMode === 'list' ? 'justify-between gap-4' : 'justify-between'}`}>
                        <div className="flex items-baseline gap-2">
                          <span className="text-[#D4AF37] font-bold">
                            {formatPrice(product.price)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-white/40 text-sm line-through">
                              {formatPrice(product.originalPrice)}
                            </span>
                          )}
                        </div>
                        {viewMode === 'list' && (
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              addToCart(product, 1);
                            }}
                            className="px-6 py-2 bg-[#D4AF37] text-black font-semibold rounded-lg hover:bg-[#E5C048] transition-all flex items-center gap-2 whitespace-nowrap"
                          >
                            <ShoppingBag className="w-4 h-4" />
                            افزودن به سبد خرید
                          </button>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
