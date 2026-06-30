import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Lookbook } from './pages/Lookbook';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { News } from './pages/News';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ForgotPassword } from './pages/ForgotPassword';
import { Account } from './pages/Account';
import { PromoSets } from './pages/PromoSets';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { NewsletterPopup } from './components/NewsletterPopup';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

type Page = 'home' | 'shop' | 'product' | 'cart' | 'checkout' | 'lookbook' | 'about' | 'contact' | 'news' | 'login' | 'register' | 'forgot-password' | 'account' | 'promo' | 'admin' | 'admin-dashboard';
type Language = 'EN' | 'ES';

const MARQUEE_ITEMS = [
  'Miễn phí giao hàng toàn quốc',
  'Đổi trả trong 30 ngày',
  'Bộ sưu tập mới Thu Đông 2026',
  'Ưu đãi độc quyền thành viên',
  'Thiết kế độc quyền HOAIPHAM',
  'Chất liệu cao cấp được kiểm định',
];

function PromoMarquee() {
  return (
    <div className="overflow-hidden py-3" style={{ backgroundColor: '#4F3E31' }}>
      <motion.div
        className="flex items-center gap-12 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 38, ease: 'linear' }}
      >
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center gap-12 flex-shrink-0">
            {MARQUEE_ITEMS.map((text, j) => (
              <span key={j} className="flex items-center gap-8">
                <span
                  className="text-[10px] tracking-[0.38em] uppercase font-light"
                  style={{ color: '#C9A96E', fontFamily: 'var(--font-body)' }}
                >
                  {text}
                </span>
                <span style={{ color: 'rgba(176,139,87,0.4)', fontSize: 9 }}>✦</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<number>(1);
  const [cartCount, setCartCount] = useState(0);
  const [language, setLanguage] = useState<Language>('EN');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isUserAuthenticated, setIsUserAuthenticated] = useState(false);
  const [showNewsletterPopup, setShowNewsletterPopup] = useState(false);

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem('hoaiphamNewsletterSeen');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => setShowNewsletterPopup(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleCloseNewsletter = () => {
    setShowNewsletterPopup(false);
    sessionStorage.setItem('hoaiphamNewsletterSeen', 'true');
  };

  const handleNavigation = (page: string, productId?: number) => {
    if (page === 'account' && !isUserAuthenticated) {
      setCurrentPage('login');
      return;
    }
    setCurrentPage(page as Page);
    if (productId) setSelectedProductId(productId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminLogin = () => {
    setIsAdminAuthenticated(true);
    setCurrentPage('admin-dashboard');
  };

  const handleUserLogin = () => setIsUserAuthenticated(true);
  const handleUserRegister = () => setIsUserAuthenticated(true);
  const handleUserLogout = () => {
    setIsUserAuthenticated(false);
    setCurrentPage('home');
  };

  const handleAddToCart = () => {
    setCartCount(cartCount + 1);
    toast.success('Đã thêm vào giỏ hàng!', { duration: 3000 });
  };

  const handleLanguageChange = (lang: Language) => setLanguage(lang);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigation} language={language} />;
      case 'shop':
        return <Shop onNavigate={handleNavigation} language={language} />;
      case 'product':
        return (
          <ProductDetail
            productId={selectedProductId}
            onNavigate={handleNavigation}
            onAddToCart={handleAddToCart}
            language={language}
          />
        );
      case 'cart':
        return <Cart onNavigate={handleNavigation} language={language} />;
      case 'checkout':
        return <Checkout onNavigate={handleNavigation} language={language} />;
      case 'lookbook':
        return <Lookbook language={language} />;
      case 'about':
        return <About language={language} />;
      case 'contact':
        return <Contact language={language} />;
      case 'news':
        return <News onNavigate={handleNavigation} />;
      case 'login':
        return <Login onNavigate={handleNavigation} onLogin={handleUserLogin} language={language} />;
      case 'register':
        return <Register onNavigate={handleNavigation} onRegister={handleUserRegister} language={language} />;
      case 'forgot-password':
        return <ForgotPassword onNavigate={handleNavigation} language={language} />;
      case 'account':
        return <Account onNavigate={handleNavigation} language={language} />;
      case 'promo':
        return <PromoSets onNavigate={handleNavigation} language={language} />;
      case 'admin':
        return <AdminLogin onLogin={handleAdminLogin} />;
      case 'admin-dashboard':
        return isAdminAuthenticated ? <AdminDashboard /> : <AdminLogin onLogin={handleAdminLogin} />;
      default:
        return <Home onNavigate={handleNavigation} language={language} />;
    }
  };

  const isAdminPage = currentPage === 'admin' || currentPage === 'admin-dashboard';

  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: 'var(--font-body)' }}>
      {!isAdminPage && (
        <Header
          currentPage={currentPage}
          onNavigate={handleNavigation}
          cartCount={cartCount}
          language={language}
          onLanguageChange={handleLanguageChange}
          isUserAuthenticated={isUserAuthenticated}
          onLogout={handleUserLogout}
        />
      )}

      <main>{renderPage()}</main>

      {/* Marquee strip above footer */}
      {!isAdminPage && <PromoMarquee />}

      {!isAdminPage && <Footer language={language} onNavigate={handleNavigation} />}

      {!isAdminPage && (
        <NewsletterPopup
          isOpen={showNewsletterPopup}
          onClose={handleCloseNewsletter}
          language={language}
        />
      )}

      <Toaster position="bottom-right" />
    </div>
  );
}
