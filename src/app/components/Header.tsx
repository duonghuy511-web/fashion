import { ShoppingBag, Menu, X, Search, User, Shield, LogOut, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import logoImg from '@/imports/logo_sticker.png';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  cartCount: number;
  language: 'EN' | 'ES';
  onLanguageChange: (lang: 'EN' | 'ES') => void;
  isUserAuthenticated: boolean;
  onLogout: () => void;
}

export function Header({
  currentPage,
  onNavigate,
  cartCount,
  isUserAuthenticated,
  onLogout,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Trang chủ' },
    { id: 'lookbook', label: 'Bộ sưu tập' },
    { id: 'shop', label: 'Sản phẩm' },
    { id: 'about', label: 'Về HOAIPHAM' },
    { id: 'news', label: 'Tin tức' },
    { id: 'contact', label: 'Liên hệ' },
  ];

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: '#4F3E31',
        backdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid rgba(176,139,87,0.25)' : '1px solid rgba(176,139,87,0.12)',
        boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.25)' : 'none',
      }}
    >
      {/* Main header row */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="h-[70px] flex items-center justify-between gap-8">

          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex-shrink-0 flex items-center gap-3 hover:opacity-80 transition-opacity duration-300"
          >
            <ImageWithFallback
              src={logoImg}
              alt="HOAIPHAM"
              className="h-10 w-auto object-contain"
            />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 flex-1 justify-center">
            {navItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => onNavigate(item.id)}
                className="relative text-[11px] tracking-[0.22em] uppercase transition-all duration-300 group"
                style={{
                  color: currentPage === item.id ? '#C9A96E' : '#EFE7DC',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  opacity: currentPage === item.id ? 1 : 0.72,
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; (e.currentTarget as HTMLElement).style.color = '#C9A96E'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = currentPage === item.id ? '1' : '0.72'; (e.currentTarget as HTMLElement).style.color = currentPage === item.id ? '#C9A96E' : '#EFE7DC'; }}
              >
                {item.label}
                <span
                  className="absolute -bottom-1 left-0 h-px transition-all duration-300"
                  style={{
                    backgroundColor: '#C9A96E',
                    width: currentPage === item.id ? '100%' : '0%',
                  }}
                />
              </button>
            ))}
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-5">
            <button
              className="hidden md:block transition-colors duration-300"
              style={{ color: 'rgba(239,231,220,0.65)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#C9A96E'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(239,231,220,0.65)'; }}
            >
              <Search size={17} strokeWidth={1.4} />
            </button>

            <button
              className="hidden md:block transition-colors duration-300"
              style={{ color: 'rgba(239,231,220,0.65)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#C9A96E'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(239,231,220,0.65)'; }}
            >
              <Heart size={17} strokeWidth={1.4} />
            </button>

            {/* Account */}
            <div className="relative hidden md:block">
              <button
                onClick={() => {
                  if (isUserAuthenticated) {
                    setShowAccountMenu(!showAccountMenu);
                  } else {
                    onNavigate('login');
                  }
                }}
                className="transition-colors duration-300"
                style={{ color: 'rgba(239,231,220,0.65)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#C9A96E'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(239,231,220,0.65)'; }}
              >
                <User size={17} strokeWidth={1.4} />
              </button>

              <AnimatePresence>
                {showAccountMenu && isUserAuthenticated && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full mt-3 w-52 shadow-xl z-50"
                    style={{
                      backgroundColor: '#3A2D23',
                      border: '1px solid rgba(176,139,87,0.3)',
                    }}
                  >
                    <button
                      onClick={() => { onNavigate('account'); setShowAccountMenu(false); }}
                      className="w-full px-5 py-3.5 text-left text-[11px] tracking-[0.15em] uppercase transition-colors"
                      style={{ color: '#EFE7DC', fontFamily: 'var(--font-body)' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(176,139,87,0.15)'; (e.currentTarget as HTMLElement).style.color = '#C9A96E'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#EFE7DC'; }}
                    >
                      Tài khoản của tôi
                    </button>
                    <div style={{ borderTop: '1px solid rgba(176,139,87,0.2)' }} />
                    <button
                      onClick={() => { onLogout(); setShowAccountMenu(false); }}
                      className="w-full px-5 py-3.5 text-left text-[11px] tracking-[0.15em] uppercase transition-colors flex items-center gap-2"
                      style={{ color: 'rgba(239,231,220,0.55)', fontFamily: 'var(--font-body)' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(176,139,87,0.15)'; (e.currentTarget as HTMLElement).style.color = '#C9A96E'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'rgba(239,231,220,0.55)'; }}
                    >
                      <LogOut size={12} strokeWidth={1.5} />
                      Đăng xuất
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Cart */}
            <button
              onClick={() => onNavigate('cart')}
              className="relative transition-colors duration-300"
              style={{ color: 'rgba(239,231,220,0.65)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#C9A96E'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(239,231,220,0.65)'; }}
            >
              <ShoppingBag size={17} strokeWidth={1.4} />
              {cartCount > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full text-[9px] flex items-center justify-center font-medium"
                  style={{ backgroundColor: '#B08B57', color: '#F9F7F4' }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin */}
            <button
              onClick={() => onNavigate('admin')}
              className="hidden sm:block transition-colors duration-300"
              style={{ color: 'rgba(239,231,220,0.18)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(239,231,220,0.4)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(239,231,220,0.18)'; }}
            >
              <Shield size={13} strokeWidth={1.3} />
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden transition-colors duration-300"
              style={{ color: '#EFE7DC' }}
            >
              {mobileMenuOpen ? <X size={20} strokeWidth={1.4} /> : <Menu size={20} strokeWidth={1.4} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden"
            style={{ backgroundColor: '#3A2D23', borderTop: '1px solid rgba(176,139,87,0.2)' }}
          >
            <nav className="px-6 py-8 flex flex-col gap-6">
              {navItems.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => { onNavigate(item.id); setMobileMenuOpen(false); }}
                  className="text-left text-[12px] tracking-[0.25em] uppercase transition-colors"
                  style={{
                    color: currentPage === item.id ? '#C9A96E' : '#EFE7DC',
                    fontFamily: 'var(--font-body)',
                    fontWeight: 500,
                  }}
                >
                  {item.label}
                </button>
              ))}
              <div style={{ borderTop: '1px solid rgba(176,139,87,0.2)', paddingTop: '1.5rem', marginTop: '0.5rem' }}>
                {isUserAuthenticated ? (
                  <div className="flex flex-col gap-4">
                    <button
                      onClick={() => { onNavigate('account'); setMobileMenuOpen(false); }}
                      className="text-left text-[12px] tracking-[0.25em] uppercase"
                      style={{ color: '#EFE7DC', fontFamily: 'var(--font-body)' }}
                    >
                      Tài khoản
                    </button>
                    <button
                      onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                      className="text-left text-[12px] tracking-[0.25em] uppercase flex items-center gap-2"
                      style={{ color: 'rgba(239,231,220,0.55)', fontFamily: 'var(--font-body)' }}
                    >
                      <LogOut size={12} /> Đăng xuất
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => { onNavigate('login'); setMobileMenuOpen(false); }}
                    className="text-left text-[12px] tracking-[0.25em] uppercase"
                    style={{ color: '#EFE7DC', fontFamily: 'var(--font-body)' }}
                  >
                    Đăng nhập
                  </button>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
