import { Instagram, Facebook, Youtube } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import logoImg from '@/imports/logo_sticker.png';

interface FooterProps {
  language: 'EN' | 'ES';
  onNavigate?: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: string) => {
    if (onNavigate) onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ backgroundColor: '#4F3E31', color: '#EFE7DC' }}>
      {/* Top accent line */}
      <div style={{ height: 1, backgroundColor: '#B08B57', opacity: 0.4 }} />

      <div className="max-w-[1440px] mx-auto px-8 md:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <button onClick={() => handleNav('home')} className="mb-7 block">
              <ImageWithFallback
                src={logoImg}
                alt="HOAIPHAM"
                className="h-14 w-auto object-contain"
              />
            </button>
            <p
              className="text-sm leading-relaxed mb-8"
              style={{ color: 'rgba(239,231,220,0.65)', fontFamily: 'var(--font-body)', fontWeight: 300, letterSpacing: '0.03em' }}
            >
              Thương hiệu thời trang công sở cao cấp, nơi mỗi thiết kế tôn vinh vẻ đẹp thanh lịch và bản lĩnh của người mặc.
            </p>
            <div className="flex gap-5">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <button
                  key={i}
                  className="transition-all duration-300"
                  style={{ color: 'rgba(239,231,220,0.5)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#B08B57'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(239,231,220,0.5)'; }}
                >
                  <Icon size={18} strokeWidth={1.4} />
                </button>
              ))}
            </div>
          </div>

          {/* Links column */}
          <div>
            <h4
              className="text-[11px] tracking-[0.35em] uppercase mb-7"
              style={{ color: '#B08B57', fontFamily: 'var(--font-body)', fontWeight: 600 }}
            >
              VỀ HOAIPHAM
            </h4>
            <ul className="space-y-4">
              {[
                { label: 'Về thương hiệu', page: 'about' },
                { label: 'Bộ sưu tập', page: 'lookbook' },
                { label: 'Tin tức & Blog', page: 'lookbook' },
                { label: 'Tuyển dụng', page: 'about' },
              ].map(({ label, page }) => (
                <li key={label}>
                  <button
                    onClick={() => handleNav(page)}
                    className="text-sm transition-colors duration-300"
                    style={{ color: 'rgba(239,231,220,0.65)', fontFamily: 'var(--font-body)', fontWeight: 300 }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#C9A96E'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(239,231,220,0.65)'; }}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hỗ trợ */}
          <div>
            <h4
              className="text-[11px] tracking-[0.35em] uppercase mb-7"
              style={{ color: '#B08B57', fontFamily: 'var(--font-body)', fontWeight: 600 }}
            >
              HỖ TRỢ KHÁCH HÀNG
            </h4>
            <ul className="space-y-4">
              {[
                { label: 'Chính sách đổi trả', page: 'contact' },
                { label: 'Chính sách bảo mật', page: 'contact' },
                { label: 'Điều khoản sử dụng', page: 'contact' },
                { label: 'Hướng dẫn size', page: 'shop' },
                { label: 'Liên hệ', page: 'contact' },
              ].map(({ label, page }) => (
                <li key={label}>
                  <button
                    onClick={() => handleNav(page)}
                    className="text-sm transition-colors duration-300"
                    style={{ color: 'rgba(239,231,220,0.65)', fontFamily: 'var(--font-body)', fontWeight: 300 }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#C9A96E'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(239,231,220,0.65)'; }}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4
              className="text-[11px] tracking-[0.35em] uppercase mb-3"
              style={{ color: '#B08B57', fontFamily: 'var(--font-body)', fontWeight: 600 }}
            >
              ĐĂNG KÝ NHẬN TIN
            </h4>
            <p
              className="text-sm mb-6 leading-relaxed"
              style={{ color: 'rgba(239,231,220,0.6)', fontFamily: 'var(--font-body)', fontWeight: 300 }}
            >
              Nhận thông tin bộ sưu tập mới và ưu đãi độc quyền dành riêng cho thành viên.
            </p>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Email của bạn"
                className="w-full px-4 py-3 text-sm bg-transparent outline-none transition-colors"
                style={{
                  border: '1px solid rgba(176,139,87,0.35)',
                  color: '#EFE7DC',
                  fontFamily: 'var(--font-body)',
                }}
                onFocus={e => { e.currentTarget.style.borderColor = '#B08B57'; }}
                onBlur={e => { e.currentTarget.style.borderColor = 'rgba(176,139,87,0.35)'; }}
              />
              <button
                className="w-full py-3 text-[11px] tracking-[0.25em] uppercase font-medium transition-all duration-300"
                style={{
                  backgroundColor: '#B08B57',
                  color: '#F9F7F4',
                  fontFamily: 'var(--font-body)',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = '#C9A96E'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = '#B08B57'; }}
              >
                Đăng ký
              </button>
            </div>
            <p
              className="text-[10px] mt-4 leading-relaxed"
              style={{ color: 'rgba(239,231,220,0.35)', fontFamily: 'var(--font-body)' }}
            >
              Bằng cách đăng ký, bạn đồng ý với Điều khoản và Chính sách bảo mật của chúng tôi.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(176,139,87,0.2)' }}
        >
          <p
            className="text-[11px] tracking-[0.12em]"
            style={{ color: 'rgba(239,231,220,0.4)', fontFamily: 'var(--font-body)' }}
          >
            © 2026 HOAIPHAM. Bảo lưu mọi quyền.
          </p>
          <p
            className="text-[10px] tracking-[0.2em] uppercase"
            style={{ color: 'rgba(176,139,87,0.5)', fontFamily: 'var(--font-body)' }}
          >
            Vẻ đẹp vượt thời gian
          </p>
        </div>
      </div>
    </footer>
  );
}
