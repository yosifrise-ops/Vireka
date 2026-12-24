import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, ShoppingCart } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import type { Product } from '@/data/products';
import { products, formatPrice } from '@/data/products';
import CategoryHero from '@/components/CategoryHero';
import CategorySeoContent from '@/components/CategorySeoContent';

const گوشواره‌ها = () => {
  const navigate = useNavigate();
  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const isInWishlist = useStore((state) => state.isInWishlist);
  const user = useStore((state) => state.user);
  const earrings = products.filter((product) => product.category === 'earrings');

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast.success(`${product.name} به سبد خرید اضافه شد.`);
  };

  const handleToggleWishlist = (productId: string) => {
    if (!user?.id) {
      toast.error('برای افزودن محصول به علاقه‌مندی‌ها، ابتدا وارد حساب کاربری شوید.');
      navigate('/login');
      return;
    }
    const wasInWishlist = isInWishlist(productId);
    toggleWishlist(productId);
    toast.success(wasInWishlist ? 'از علاقه‌مندی‌ها حذف شد' : 'به علاقه‌مندی‌ها افزوده شد');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <CategoryHero image="/images/categories/earrings.webp" title="گوشواره‌ها" description="گوشواره‌هایی برای تکمیل استایل شما" />
      <CategorySeoContent category="earrings" />

      <div className="container mx-auto px-4 py-16">
        {earrings.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {earrings.map((product) => (
              <Card key={product.id} className="bg-[#0a0a0a] border border-[#1a1a1a] hover:border-[#D4AF37] transition-all overflow-hidden group luxury-card">
                <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
                  <img
                    loading="lazy"
                    decoding="async"
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    className={`maleka-photo-control absolute top-2 right-2 z-10 ${
                      isInWishlist(product.id) ? 'text-red-500' : 'text-white'
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleWishlist(product.id);
                    }}
                  >
                    <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                  </Button>
                </div>
                <CardContent className="p-4">
                  <h3 className="text-[#D4AF37] font-semibold mb-2 cursor-pointer hover:text-[#E5C048]" onClick={() => navigate(`/product/${product.id}`)}>
                    {product.name}
                  </h3>
                  <p className="text-white/60 text-sm mb-3">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      {product.originalPrice && (
                        <span className="text-white/40 line-through text-sm mr-2">{formatPrice(product.originalPrice)}</span>
                      )}
                      <span className="text-[#D4AF37] font-bold">{formatPrice(product.price)}</span>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleAddToCart(product)}
                      className="bg-[#D4AF37] hover:bg-[#E5C048] text-black font-semibold"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-400 text-xl">در حال حاضر گوشواره‌ای برای نمایش وجود ندارد.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default گوشواره‌ها;