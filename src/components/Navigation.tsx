import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingBag, Heart, User, Crown, ChevronDown } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useAuth } from '@/contexts/AuthContext';
import ThemeSelector from '@/components/ThemeSelector';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isShopDropdownOpen, setIsShopDropdownOpen] = useState(false);
  const [isSupportDropdownOpen, setIsSupportDropdownOpen] = useState(false);
  const [isWishlistPreviewOpen, setIsWishlistPreviewOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { cart, wishlist, isAuthenticated, user, logout, login, loadUserData } = useStore();
  const { user: authUser } = useAuth();
  const shopDropdownRef = useRef<HTMLDivElement>(null);
  const supportDropdownRef = useRef<HTMLDivElement>(null);
  const wishlistPreviewRef = useRef<HTMLDivElement>(null);
  const scrollFrame = useRef<number | null>(null);
  
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  // Sync AuthContext user to Zustand store
  useEffect(() => {
    if (authUser && !isAuthenticated) {
      const userData = {
        id: authUser.id,
        name: authUser.email?.split('@')[0] || 'کاربر',
        email: authUser.email || '',
        mobile: '',
        role: (authUser.email?.includes('admin') ? 'admin' : 'user') as 'user' | 'admin'
      };
      login(userData);
      
      // Load user data from Supabase
      loadUserData(authUser.id);
    }
  }, [authUser, isAuthenticated, login, loadUserData]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollFrame.current !== null) return;
      scrollFrame.current = window.requestAnimationFrame(() => {
        const next = window.scrollY > 50;
        setIsScrolled((current) => current === next ? current : next);
        scrollFrame.current = null;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollFrame.current !== null) window.cancelAnimationFrame(scrollFrame.current);
    };
  }, []);

  // Close the wishlist preview when the user taps/clicks outside it.
  useEffect(() => {
    const handleWishlistOutside = (event: PointerEvent) => {
      if (wishlistPreviewRef.current && !wishlistPreviewRef.current.contains(event.target as Node)) {
        setIsWishlistPreviewOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleWishlistOutside);
    return () => document.removeEventListener('pointerdown', handleWishlistOutside);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (shopDropdownRef.current && !shopDropdownRef.current.contains(event.target as Node)) {
        setIsShopDropdownOpen(false);
      }
      if (supportDropdownRef.current && !supportDropdownRef.current.contains(event.target as Node)) {
        setIsSupportDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const shopCategories = [
    { name: 'گردنبند و مدال', path: '/necklaces' },
    { name: 'گوشواره و پیرسینگ', path: '/earrings' },
    { name: 'انگشتر نقره', path: '/rings' },
    { name: 'دستبند و پابند', path: '/bracelets' },
    { name: 'حلقه و ست ازدواج', path: '/bridal-sets' },
    { name: 'حرز و ساعت نقره', path: '/collections?category=kids' },
    { name: 'شمش و ساچمه نقره', path: '/collections?category=silver-bars' },
  ];

  const supportLinks = [
    { name: 'پرسش‌های متداول', path: '/faqs' },
    { name: 'ارسال سفارش', path: '/shipping' },
    { name: 'شرایط بازگشت', path: '/returns' },
    { name: 'راهنمای سایز', path: '/size-guide' },
    { name: 'راهنمای نگهداری نقره', path: '/care-guide' },
  ];

  const navLinks = [
    { name: 'خانه', path: '/' },
    { name: 'فروشگاه', path: '/collections' },
    { name: 'دسته‌بندی‌ها', hasDropdown: true, categories: shopCategories },
    { name: 'راهنمای خرید', hasDropdown: true, categories: supportLinks },
    { name: 'تماس با ما', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 w-full max-w-[100vw] overflow-visible transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0f14]/80 backdrop-blur-xl border-b border-[#aebbc6]/15'
          : 'bg-transparent'
      }`}
    >
      <div className="section-padding w-full max-w-full">
        <div className="flex w-full min-w-0 items-center justify-between min-h-16 sm:min-h-20 gap-1 sm:gap-3">
          {/* Logo */}
          <Link to="/" className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2 group">
            <Crown className="w-6 h-6 sm:w-8 sm:h-8 shrink-0 text-[#C5D0D9] transition-transform duration-300 group-hover:scale-110" />
            <div className="flex flex-col">
              <span className="brand-font text-lg sm:text-xl font-bold tracking-normal gold-gradient whitespace-nowrap">
                نقره <span className="maleka-wordmark">ملکا</span>
              </span>
              <span className="hidden min-[380px]:block text-[9px] sm:text-[10px] tracking-[0.2em] text-[#C5D0D9]/70 uppercase">
                نقره ملکا
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="maleka-desktop-navigation hidden xl:flex items-center gap-4 2xl:gap-6">
            {navLinks.map((link) => (
              link.hasDropdown ? (
                <div
                  key={link.name}
                  className="relative"
                  ref={link.name === 'دسته‌بندی‌ها' ? shopDropdownRef : supportDropdownRef}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={link.name === 'دسته‌بندی‌ها' ? isShopDropdownOpen : isSupportDropdownOpen}
                    onClick={() => link.name === 'دسته‌بندی‌ها' ? setIsShopDropdownOpen((open) => !open) : setIsSupportDropdownOpen((open) => !open)}
                    className={`nav-link text-sm uppercase tracking-wider flex items-center gap-1 py-3 focus-visible:outline-2 focus-visible:outline-[#C5D0D9] ${
                    (link.name === 'دسته‌بندی‌ها' && isShopDropdownOpen) || (link.name === 'راهنمای خرید' && isSupportDropdownOpen) ? 'text-[#C5D0D9]' : ''
                  }`}>
                    {link.name}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <div className={`maleka-nav-dropdown-panel absolute top-full right-0 mt-2 z-[70] w-56 max-w-[calc(100vw-2rem)] overflow-hidden bg-[#10171D] border border-[#C5D0D9]/25 rounded-xl shadow-2xl shadow-black/60 transition-all duration-200 ${
                    (link.name === 'دسته‌بندی‌ها' && isShopDropdownOpen) || (link.name === 'راهنمای خرید' && isSupportDropdownOpen) ? 'opacity-100 visible' : 'opacity-0 invisible'
                  }`}>
                    {link.categories?.map((category) => (
                      <Link
                        key={category.path}
                        to={category.path || '/'}
                        className={`block px-4 py-3 text-sm text-white/80 hover:bg-[#1a1a1a] hover:text-[#C5D0D9] transition-colors ${
                          isActive(category.path || '/') ? 'text-[#C5D0D9]' : ''
                        }`}
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path || '/'}
                  className={`nav-link text-sm uppercase tracking-wider ${
                    isActive(link.path || '/') ? 'text-[#C5D0D9]' : ''
                  }`}
                >
                  {link.name}
                </Link>
              )
            ))}
          </nav>

          {/* Right Actions */}
          <div className="maleka-header-actions flex shrink-0 items-center gap-0 sm:gap-1">
            {/* One-tap theme toggle sits directly beside the wishlist action. */}
            <ThemeSelector className="flex" />

            {/* علاقه‌مندی‌ها + واکنش شناور هنگام hover/focus */}
            <div
              ref={wishlistPreviewRef}
              className="maleka-wishlist-hover relative"
              onMouseEnter={() => setIsWishlistPreviewOpen(true)}
              onMouseLeave={() => setIsWishlistPreviewOpen(false)}
              onFocus={() => setIsWishlistPreviewOpen(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setIsWishlistPreviewOpen(false);
                }
              }}
            >
              <button
                type="button"
                aria-label="مشاهده علاقه‌مندی‌ها"
                aria-haspopup="true"
                aria-expanded={isWishlistPreviewOpen}
                onClick={() => {
                  if (window.matchMedia('(hover: none)').matches) {
                    setIsWishlistPreviewOpen((open) => !open);
                  } else {
                    navigate('/wishlist');
                  }
                }}
                className="maleka-header-icon-button relative grid h-10 w-10 shrink-0 place-items-center text-white/70 hover:text-[#C5D0D9] transition-colors"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#C5D0D9] text-black text-xs font-bold rounded-full flex items-center justify-center">
                    {new Intl.NumberFormat('fa-IR').format(wishlistCount)}
                  </span>
                )}
              </button>
              <div
                role="status"
                aria-live="polite"
                className={`maleka-wishlist-preview absolute right-1/2 top-[calc(100%+0.7rem)] z-[90] w-56 max-w-[calc(100vw-2rem)] translate-x-1/2 rounded-xl border p-3 text-right shadow-2xl transition-all duration-200 ${isWishlistPreviewOpen ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-1 opacity-0 pointer-events-none'}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">علاقه‌مندی‌های شما</span>
                  <Heart className="h-4 w-4 shrink-0" />
                </div>
                <p className="mt-1 text-xs leading-6">
                  {wishlistCount > 0
                    ? `${new Intl.NumberFormat('fa-IR').format(wishlistCount)} محصول در فهرست شما ذخیره شده است.`
                    : 'هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید.'}
                </p>
                <button type="button" onClick={() => navigate('/wishlist')} className="mt-2 w-full rounded-md bg-[#53616c] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#657582]">مشاهده فهرست علاقه‌مندی‌ها</button>
              </div>
            </div>

            {/* Cart */}
            <button
              onClick={() => navigate('/cart')}
              className="maleka-header-icon-button relative grid h-10 w-10 shrink-0 place-items-center text-white/70 hover:text-[#C5D0D9] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#C5D0D9] text-black text-xs font-bold rounded-full flex items-center justify-center">
                  {new Intl.NumberFormat('fa-IR').format(cartCount)}
                </span>
              )}
            </button>

            {/* User */}
            {isAuthenticated ? (
              <Sheet>
                <SheetTrigger asChild>
                  <button className="maleka-header-icon-button grid h-10 w-10 shrink-0 place-items-center text-white/70 hover:text-[#C5D0D9] transition-colors">
                    <User className="w-5 h-5" />
                  </button>
                </SheetTrigger>
                <SheetContent side="right" className="maleka-account-sheet bg-[#0a0a0a] border-l border-[#1a1a1a] w-[min(20rem,90vw)] max-w-[90vw]">
                  <div className="flex flex-col h-full pt-8">
                    <div className="text-center mb-8">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#C5D0D9] to-[#667783] flex items-center justify-center">
                        <User className="w-10 h-10 text-black" />
                      </div>
                      <h3 className="text-xl font-semibold text-white">{user?.name}</h3>
                      <p className="text-sm text-white/60">{user?.email}</p>
                    </div>
                    <nav className="flex flex-col gap-2">
                      <Link
                        to="/profile"
                        className="flex items-center gap-3 px-4 py-3 text-white/80 hover:bg-[#1a1a1a] hover:text-[#C5D0D9] rounded-lg transition-colors"
                      >
                        <User className="w-5 h-5" />
                        حساب کاربری
                      </Link>
                      <Link
                        to="/orders"
                        className="flex items-center gap-3 px-4 py-3 text-white/80 hover:bg-[#1a1a1a] hover:text-[#C5D0D9] rounded-lg transition-colors"
                      >
                        <ShoppingBag className="w-5 h-5" />
                        سفارش‌های من
                      </Link>
                      <Link
                        to="/wishlist"
                        className="flex items-center gap-3 px-4 py-3 text-white/80 hover:bg-[#1a1a1a] hover:text-[#C5D0D9] rounded-lg transition-colors"
                      >
                        <Heart className="w-5 h-5" />
                        علاقه‌مندی‌ها
                      </Link>
                      {user?.role === 'admin' && (
                        <Link
                          to="/admin"
                          className="flex items-center gap-3 px-4 py-3 text-white/80 hover:bg-[#1a1a1a] hover:text-[#C5D0D9] rounded-lg transition-colors"
                        >
                          <Crown className="w-5 h-5" />
                          مدیریت فروشگاه
                        </Link>
                      )}
                    </nav>
                    <div className="mt-auto pb-8">
                      <button
                        onClick={async () => {
                          await logout();
                          navigate('/');
                        }}
                        className="w-full py-3 border border-[#C5D0D9] text-[#C5D0D9] hover:bg-[#C5D0D9] hover:text-black rounded-lg transition-all"
                      >
                        خروج از حساب
                      </button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="hidden 2xl:flex items-center gap-2 px-4 py-2 border border-[#C5D0D9] text-[#C5D0D9] hover:bg-[#C5D0D9] hover:text-black rounded-lg transition-all text-sm"
              >
                <User className="w-4 h-4" />
                ورود
              </button>
            )}

            {/* Mobile navigation control */}
            <div className="maleka-header-theme-menu flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((open) => !open)}
                className="maleka-mobile-menu-trigger xl:hidden grid h-10 w-10 shrink-0 place-items-center text-white/80 hover:text-[#C5D0D9] transition-colors"
                aria-label={isMobileMenuOpen ? "بستن منو" : "باز کردن منو"}
                aria-expanded={isMobileMenuOpen}
                aria-controls="maleka-mobile-navigation"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="maleka-mobile-navigation"
        className={`maleka-mobile-menu-panel 2xl:hidden fixed inset-x-0 top-16 sm:top-20 z-40 w-full max-w-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-[#aebbc6]/20 transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <nav className="flex flex-col w-full min-w-0 p-4 sm:p-6 gap-3">
          {navLinks.map((link) => (
            link.hasDropdown ? (
              <div key={link.name}>
                <div className="text-lg py-2 text-[#C5D0D9] font-semibold mb-2">{link.name}</div>
                <div className="pr-4 space-y-2">
                  {link.categories?.map((category) => (
                    <Link
                      key={category.path}
                      to={category.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`maleka-mobile-nav-item block py-2 text-sm ${
                        isActive(category.path) ? 'text-[#C5D0D9]' : 'text-white/80'
                      }`}
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.path}
                to={link.path || '/'}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`maleka-mobile-nav-item text-lg py-2 border-b border-[#1a1a1a] ${
                  isActive(link.path || '/') ? 'text-[#C5D0D9]' : 'text-white/80'
                }`}
              >
                {link.name}
              </Link>
            )
          ))}
          {!isAuthenticated && (
            <Link
              to="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="maleka-auth-cta mt-4 py-3 bg-[#C5D0D9] text-black text-center font-semibold rounded-lg"
            >
              ورود / ثبت‌نام
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
