import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { ArrowRight, Star, Shield, RefreshCw, Truck } from 'lucide-react';
import imgHero from '@/imports/Hero_Banner.jpeg';
import imgEditorial from '@/imports/Editorial_Banner___nh_n_n_to_n_chi_u_ngang_.jpeg';
import imgProduct1 from '@/imports/S_n_ph_m_n_i_b_t_1___Vest_nam_Classic_Taupe.jpeg';
import imgProduct2 from '@/imports/S_n_ph_m_n_i_b_t_2___B__peplum_n__thanh_l_ch.jpeg';
import imgProduct3 from '@/imports/S_n_ph_m_n_i_b_t_3____o_s__mi_l_a_cao_c_p.jpeg';
import imgProduct4 from '@/imports/S_n_ph_m_n_i_b_t_4___Qu_n_t_y__ng_su_ng_n_.jpeg';
import imgProduct5 from '@/imports/S_n_ph_m_n_i_b_t_5___T_i_x_ch_c_ng_s_.jpeg';
import imgLookbook1 from '@/imports/Lookbook_1.jpeg';
import imgLookbook2 from '@/imports/Lookbook_2.jpeg';
import imgPhuKien from '@/imports/Danh_m_c___Ph__Ki_n.jpeg';

interface HomeProps {
  onNavigate: (page: string) => void;
  language: 'EN' | 'ES';
}

const GOLD = '#B08B57';
const GOLD_LIGHT = '#C9A96E';
const BEIGE = '#EFE7DC';
const IVORY = '#F9F7F4';
const CREAM = '#F4EFE8';
const TAUPE = '#8A7665';
const BROWN = '#4F3E31';

export function Home({ onNavigate }: HomeProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const products = [
    {
      name: 'Vest nam Classic Taupe',
      price: '3.200.000 ₫',
      tag: 'Nổi bật',
      image: imgProduct1,
    },
    {
      name: 'Bộ peplum nữ thanh lịch',
      price: '2.850.000 ₫',
      tag: 'Mới',
      image: imgProduct2,
    },
    {
      name: 'Áo sơ mi lụa cao cấp',
      price: '1.950.000 ₫',
      tag: 'Mới',
      image: imgProduct3,
    },
    {
      name: 'Quần tây ống suông nữ',
      price: '1.650.000 ₫',
      tag: 'Bán chạy',
      image: imgProduct4,
    },
    {
      name: 'Túi xách công sở',
      price: '2.200.000 ₫',
      tag: 'Mới',
      image: imgProduct5,
    },
  ];

  const categories = [
    { name: 'Áo', image: imgProduct3 },
    { name: 'Quần', image: imgProduct4 },
    { name: 'Vest & Blazer', image: imgProduct2 },
    { name: 'Túi xách', image: imgProduct5 },
    { name: 'Phụ kiện', image: imgPhuKien },
    { name: 'Nam giới', image: imgProduct1 },
  ];

  const features = [
    { icon: Truck, title: 'Miễn phí giao hàng', desc: 'Toàn quốc cho đơn từ 500K' },
    { icon: RefreshCw, title: 'Đổi trả 30 ngày', desc: 'Dễ dàng và không phát sinh phí' },
    { icon: Shield, title: 'Chất liệu cao cấp', desc: 'Được kiểm định nghiêm ngặt' },
    { icon: Star, title: 'Thành viên VIP', desc: 'Ưu đãi độc quyền mỗi tháng' },
  ];

  const lookbookImages = [
    {
      title: 'Phong cách văn phòng',
      sub: 'Thanh lịch trong từng đường chỉ may',
      image: imgLookbook1,
    },
    {
      title: 'Bộ sưu tập thu đông',
      sub: 'Ấm áp và sang trọng',
      image: imgLookbook2,
    },
  ];

  return (
    <div className="min-h-screen antialiased w-full" style={{ backgroundColor: IVORY, color: BROWN }}>
      {/* Header offset */}
      <div className="h-[70px]" />

      {/* ━━━━━━━━━━━ HERO ━━━━━━━━━━━ */}
      <section
        className="relative w-full overflow-hidden"
        style={{ backgroundColor: CREAM, minHeight: isMobile ? '85vh' : '88vh' }}
      >
        <div className={`max-w-[1440px] mx-auto h-full flex ${isMobile ? 'flex-col' : 'flex-row'} items-stretch`}
          style={{ minHeight: isMobile ? '85vh' : '88vh' }}
        >
          {/* Left text panel */}
          <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-20 py-16 md:py-0">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 64 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              style={{ height: 1, backgroundColor: GOLD, marginBottom: 32 }}
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[11px] tracking-[0.45em] uppercase mb-5"
              style={{ color: GOLD, fontFamily: 'var(--font-body)', fontWeight: 600 }}
            >
              Bộ sưu tập 2026
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35 }}
              className="leading-[1.05] mb-7"
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 300,
                fontSize: isMobile ? '3.2rem' : 'clamp(3.5rem, 6vw, 5.8rem)',
                color: BROWN,
                letterSpacing: '0.06em',
                fontStyle: 'normal',
              }}
            >
              VẺ ĐẸP
              <br />
              <span style={{ color: GOLD, fontStyle: 'italic', fontWeight: 300 }}>VƯỢT</span>
              <br />
              THỜI GIAN
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-[15px] leading-relaxed mb-10 max-w-[420px]"
              style={{ color: TAUPE, fontFamily: 'var(--font-body)', fontWeight: 300 }}
            >
              HOAIPHAM mang đến phong cách thời trang công sở tinh tế, hiện đại và đẳng cấp — nơi mỗi thiết kế tôn vinh bản lĩnh và vẻ đẹp thanh lịch của người mặc.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate('shop')}
                className="px-9 py-4 text-[11px] tracking-[0.3em] uppercase font-semibold transition-all duration-300 flex items-center justify-center gap-3"
                style={{
                  backgroundColor: BROWN,
                  color: BEIGE,
                  fontFamily: 'var(--font-body)',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = GOLD; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = BROWN; }}
              >
                Khám phá bộ sưu tập
                <ArrowRight size={14} strokeWidth={2} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate('lookbook')}
                className="px-9 py-4 text-[11px] tracking-[0.3em] uppercase font-medium transition-all duration-300"
                style={{
                  border: `1px solid ${GOLD}`,
                  color: GOLD,
                  fontFamily: 'var(--font-body)',
                  backgroundColor: 'transparent',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = GOLD; (e.currentTarget as HTMLElement).style.color = IVORY; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; (e.currentTarget as HTMLElement).style.color = GOLD; }}
              >
                Xem Lookbook
              </motion.button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="flex gap-10 mt-14"
            >
              {[
                { num: '500+', label: 'Thiết kế độc quyền' },
                { num: '50K+', label: 'Khách hàng tin dùng' },
                { num: '8+', label: 'Năm kinh nghiệm' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <p className="text-xl font-semibold mb-1" style={{ color: GOLD, fontFamily: 'var(--font-heading)' }}>{num}</p>
                  <p className="text-[11px] tracking-wide" style={{ color: TAUPE, fontFamily: 'var(--font-body)' }}>{label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right image panel */}
          {!isMobile && (
            <div className="relative w-[44%] flex-shrink-0 overflow-hidden">
              <motion.div
                initial={{ scale: 1.08, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="absolute inset-0"
              >
                <img
                  src={imgHero}
                  alt="HOAIPHAM thời trang công sở"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to right, rgba(244,239,232,0.25) 0%, transparent 30%)',
                  }}
                />
              </motion.div>

              {/* Decorative gold corner frame */}
              <div className="absolute top-8 right-8 w-16 h-16 pointer-events-none">
                <div style={{ position: 'absolute', top: 0, right: 0, width: 40, height: 1, backgroundColor: GOLD }} />
                <div style={{ position: 'absolute', top: 0, right: 0, width: 1, height: 40, backgroundColor: GOLD }} />
              </div>
              <div className="absolute bottom-8 left-0 w-16 h-16 pointer-events-none">
                <div style={{ position: 'absolute', bottom: 0, left: 0, width: 40, height: 1, backgroundColor: GOLD }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, width: 1, height: 40, backgroundColor: GOLD }} />
              </div>

              {/* Product tag */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="absolute bottom-16 left-8 px-5 py-4 backdrop-blur-sm"
                style={{ backgroundColor: 'rgba(79,62,49,0.88)', border: '1px solid rgba(176,139,87,0.3)' }}
              >
                <p className="text-[10px] tracking-[0.3em] uppercase mb-1" style={{ color: GOLD, fontFamily: 'var(--font-body)' }}>Bộ sưu tập mới</p>
                <p className="text-sm font-medium" style={{ color: BEIGE, fontFamily: 'var(--font-heading)' }}>Thu Đông 2026</p>
              </motion.div>
            </div>
          )}

          {/* Mobile image */}
          {isMobile && (
            <div className="relative w-full h-[60vw] overflow-hidden">
              <img
                src={imgHero}
                alt="HOAIPHAM"
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        >
          <p className="text-[9px] tracking-[0.4em] uppercase" style={{ color: TAUPE, fontFamily: 'var(--font-body)' }}>Cuộn xuống</p>
          <div style={{ width: 1, height: 32, backgroundColor: GOLD, opacity: 0.5 }} />
        </motion.div>
      </section>

      {/* ━━━━━━━━━━━ FEATURED PRODUCTS ━━━━━━━━━━━ */}
      <section className="py-20 md:py-28 px-6 md:px-16" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14"
          >
            <div>
              <p className="text-[11px] tracking-[0.4em] uppercase mb-3" style={{ color: GOLD, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                Khám phá
              </p>
              <h2
                className="text-3xl md:text-4xl font-light"
                style={{ fontFamily: 'var(--font-heading)', color: BROWN, letterSpacing: '0.04em' }}
              >
                Sản phẩm nổi bật
              </h2>
            </div>
            <button
              onClick={() => onNavigate('shop')}
              className="mt-5 md:mt-0 text-[11px] tracking-[0.25em] uppercase flex items-center gap-2 transition-colors duration-300"
              style={{ color: GOLD, fontFamily: 'var(--font-body)', fontWeight: 500 }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = BROWN; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = GOLD; }}
            >
              Xem tất cả <ArrowRight size={14} />
            </button>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => onNavigate('product')}
              >
                <div className="relative aspect-[3/4] overflow-hidden mb-4" style={{ backgroundColor: BEIGE }}>
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-top"
                    whileHover={{ scale: 1.07 }}
                    transition={{ duration: 0.7 }}
                  />
                  {/* Tag */}
                  <div
                    className="absolute top-3 left-3 px-2.5 py-1 text-[9px] tracking-[0.2em] uppercase font-semibold"
                    style={{ backgroundColor: GOLD, color: IVORY, fontFamily: 'var(--font-body)' }}
                  >
                    {product.tag}
                  </div>
                  {/* Quick shop overlay */}
                  <div
                    className="absolute inset-x-0 bottom-0 py-3.5 text-center text-[10px] tracking-[0.25em] uppercase opacity-0 group-hover:opacity-100 transition-all duration-400"
                    style={{ backgroundColor: 'rgba(79,62,49,0.92)', color: BEIGE, fontFamily: 'var(--font-body)', transform: 'translateY(100%)', transition: 'transform 0.35s ease, opacity 0.35s ease' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.opacity = '1'; }}
                  >
                    Thêm vào giỏ
                  </div>
                  <style>{`.group:hover .quick-shop { transform: translateY(0); opacity: 1; }`}</style>
                </div>
                <p
                  className="text-[12px] tracking-wide mb-1.5 font-medium"
                  style={{ color: BROWN, fontFamily: 'var(--font-body)' }}
                >
                  {product.name}
                </p>
                <p
                  className="text-[13px]"
                  style={{ color: GOLD, fontFamily: 'var(--font-heading)', fontWeight: 500 }}
                >
                  {product.price}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━ CATEGORIES ━━━━━━━━━━━ */}
      <section className="py-20 md:py-28 px-6 md:px-16" style={{ backgroundColor: CREAM }}>
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-[11px] tracking-[0.4em] uppercase mb-3" style={{ color: GOLD, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
              Danh mục
            </p>
            <h2
              className="text-3xl md:text-4xl font-light"
              style={{ fontFamily: 'var(--font-heading)', color: BROWN, letterSpacing: '0.04em' }}
            >
              Phong cách của bạn
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
            {categories.map((cat, index) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                onClick={() => onNavigate('shop')}
                className="group cursor-pointer"
              >
                <div
                  className="aspect-square overflow-hidden mb-3 relative"
                  style={{ backgroundColor: BEIGE }}
                >
                  <motion.img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                    style={{ backgroundColor: 'rgba(176,139,87,0.15)' }}
                  />
                </div>
                <p
                  className="text-[11px] tracking-[0.2em] uppercase text-center font-medium transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-body)', color: BROWN }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = GOLD; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = BROWN; }}
                >
                  {cat.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━ EDITORIAL BANNER ━━━━━━━━━━━ */}
      <section
        className="relative overflow-hidden"
        style={{ height: isMobile ? '70vh' : '75vh' }}
      >
        <motion.div
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 10 }}
          viewport={{ once: true }}
          className="absolute inset-0"
        >
          <img
            src={imgEditorial}
            alt="HOAIPHAM editorial"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(58,45,35,0.82) 0%, rgba(58,45,35,0.5) 45%, rgba(58,45,35,0.1) 100%)' }} />

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative h-full flex items-center px-8 md:px-20"
        >
          <div className="max-w-lg">
            <p className="text-[11px] tracking-[0.4em] uppercase mb-5" style={{ color: GOLD_LIGHT, fontFamily: 'var(--font-body)', fontWeight: 500 }}>
              Thời trang công sở
            </p>
            <h3
              className="text-3xl md:text-5xl font-light mb-5 leading-tight"
              style={{ fontFamily: 'var(--font-heading)', color: '#F9F7F4', letterSpacing: '0.03em' }}
            >
              Phong cách làm nên
              <br />
              <span style={{ color: GOLD_LIGHT, fontWeight: 700 }}>đẳng cấp</span>
            </h3>
            <p className="text-sm mb-10 leading-relaxed" style={{ color: 'rgba(239,231,220,0.8)', fontFamily: 'var(--font-body)', fontWeight: 300 }}>
              Những thiết kế được tạo ra để tôn vinh sự chuyên nghiệp và phong thái tự tin của bạn mỗi ngày.
            </p>
            <motion.button
              whileHover={{ x: 6 }}
              onClick={() => onNavigate('shop')}
              className="text-[11px] tracking-[0.3em] uppercase flex items-center gap-3 transition-colors duration-300"
              style={{ color: GOLD_LIGHT, fontFamily: 'var(--font-body)', fontWeight: 600 }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#F9F7F4'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = GOLD_LIGHT; }}
            >
              Mua sắm ngay
              <ArrowRight size={14} strokeWidth={2} />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* ━━━━━━━━━━━ LOOKBOOK GRID ━━━━━━━━━━━ */}
      <section className="py-20 md:py-28 px-6 md:px-16" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-[11px] tracking-[0.4em] uppercase mb-3" style={{ color: GOLD, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
              Cảm hứng
            </p>
            <h2
              className="text-3xl md:text-4xl font-light"
              style={{ fontFamily: 'var(--font-heading)', color: BROWN, letterSpacing: '0.04em' }}
            >
              Lookbook 2026
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5">
            {lookbookImages.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative group cursor-pointer overflow-hidden"
                style={{ aspectRatio: '4/5' }}
                onClick={() => onNavigate('lookbook')}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(58,45,35,0.88) 0%, rgba(58,45,35,0.3) 45%, transparent 70%)' }} />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h4
                    className="text-xl md:text-2xl font-light mb-2"
                    style={{ fontFamily: 'var(--font-heading)', color: '#F9F7F4', letterSpacing: '0.06em' }}
                  >
                    {item.title}
                  </h4>
                  <p className="text-sm" style={{ color: 'rgba(239,231,220,0.75)', fontFamily: 'var(--font-body)', fontWeight: 300 }}>
                    {item.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━ VÌ SAO CHỌN HOAIPHAM ━━━━━━━━━━━ */}
      <section className="py-20 md:py-28 px-6 md:px-16" style={{ backgroundColor: BEIGE }}>
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-[11px] tracking-[0.4em] uppercase mb-3" style={{ color: GOLD, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
              Cam kết
            </p>
            <h2
              className="text-3xl md:text-4xl font-light"
              style={{ fontFamily: 'var(--font-heading)', color: BROWN, letterSpacing: '0.04em' }}
            >
              Vì sao chọn HOAIPHAM?
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div
                  className="w-14 h-14 mx-auto mb-5 flex items-center justify-center transition-all duration-300"
                  style={{ border: `1px solid rgba(176,139,87,0.4)` }}
                >
                  <feature.icon size={22} strokeWidth={1.2} style={{ color: GOLD }} />
                </div>
                <h4
                  className="text-sm font-semibold mb-2"
                  style={{ fontFamily: 'var(--font-body)', color: BROWN, letterSpacing: '0.05em' }}
                >
                  {feature.title}
                </h4>
                <p
                  className="text-[12px] leading-relaxed"
                  style={{ color: TAUPE, fontFamily: 'var(--font-body)', fontWeight: 300 }}
                >
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━ ABOUT SNIPPET ━━━━━━━━━━━ */}
      <section
        className="relative overflow-hidden py-28 md:py-36 px-6 md:px-16"
        style={{ backgroundColor: BROWN }}
      >
        {/* Background texture */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #B08B57 0px, #B08B57 1px, transparent 1px, transparent 60px)',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative max-w-3xl mx-auto text-center"
        >
          <div style={{ width: 48, height: 1, backgroundColor: GOLD, margin: '0 auto 32px' }} />

          <p className="text-[11px] tracking-[0.4em] uppercase mb-6" style={{ color: GOLD_LIGHT, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
            Về thương hiệu
          </p>

          <h2
            className="text-2xl md:text-4xl font-light mb-8 leading-relaxed"
            style={{ fontFamily: 'var(--font-heading)', color: BEIGE, letterSpacing: '0.04em', fontWeight: 300 }}
          >
            "HOAIPHAM là thương hiệu thời trang công sở cao cấp hướng đến vẻ đẹp vượt thời gian, kết hợp giữa đường cắt tinh tế, chất liệu chọn lọc và phong cách thanh lịch dành cho thế hệ hiện đại."
          </h2>

          <button
            onClick={() => onNavigate('about')}
            className="text-[11px] tracking-[0.3em] uppercase flex items-center gap-2 mx-auto transition-colors duration-300"
            style={{ color: GOLD_LIGHT, fontFamily: 'var(--font-body)', fontWeight: 500 }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = BEIGE; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = GOLD_LIGHT; }}
          >
            Khám phá câu chuyện của chúng tôi <ArrowRight size={13} />
          </button>
        </motion.div>
      </section>

      {/* ━━━━━━━━━━━ NEWSLETTER ━━━━━━━━━━━ */}
      <section className="py-20 md:py-28 px-6 md:px-16" style={{ backgroundColor: CREAM }}>
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-[11px] tracking-[0.4em] uppercase mb-3" style={{ color: GOLD, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
              Thành viên
            </p>
            <h2
              className="text-2xl md:text-3xl font-light mb-4"
              style={{ fontFamily: 'var(--font-heading)', color: BROWN, letterSpacing: '0.04em' }}
            >
              Đăng ký nhận ưu đãi
            </h2>
            <p
              className="text-sm mb-8 leading-relaxed"
              style={{ color: TAUPE, fontFamily: 'var(--font-body)', fontWeight: 300 }}
            >
              Cập nhật bộ sưu tập mới và nhận ưu đãi đặc biệt dành riêng cho thành viên HOAIPHAM.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Email của bạn"
                className="flex-1 px-5 py-3.5 text-sm bg-white outline-none transition-colors"
                style={{
                  border: `1px solid rgba(176,139,87,0.3)`,
                  color: BROWN,
                  fontFamily: 'var(--font-body)',
                }}
                onFocus={e => { e.currentTarget.style.borderColor = GOLD; }}
                onBlur={e => { e.currentTarget.style.borderColor = 'rgba(176,139,87,0.3)'; }}
              />
              <button
                className="px-8 py-3.5 text-[11px] tracking-[0.25em] uppercase font-semibold transition-all duration-300"
                style={{ backgroundColor: BROWN, color: BEIGE, fontFamily: 'var(--font-body)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = GOLD; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = BROWN; }}
              >
                Đăng ký
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
