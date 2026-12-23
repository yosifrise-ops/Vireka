import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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

function App() {
  return (
    <Router>
      <div className="min-h-screen luxury-site-shell">
        <GoldScrollThreads />
        <Navigation />
        <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center text-[#D4AF37]">در حال بارگذاری صفحه...</div>}>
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
