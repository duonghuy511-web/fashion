import { motion } from 'motion/react';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import imgEditorial from '@/imports/Editorial_Banner___nh_n_n_to_n_chi_u_ngang_.jpeg';
import imgHero from '@/imports/Hero_Banner.jpeg';
import imgProduct1 from '@/imports/S_n_ph_m_n_i_b_t_1___Vest_nam_Classic_Taupe.jpeg';
import imgProduct2 from '@/imports/S_n_ph_m_n_i_b_t_2___B__peplum_n__thanh_l_ch.jpeg';
import imgProduct3 from '@/imports/S_n_ph_m_n_i_b_t_3____o_s__mi_l_a_cao_c_p.jpeg';
import imgLookbook1 from '@/imports/Lookbook_1.jpeg';
import imgLookbook2 from '@/imports/Lookbook_2.jpeg';

interface NewsProps {
  onNavigate: (page: string) => void;
}

const GOLD = '#B08B57';
const GOLD_LIGHT = '#C9A96E';
const BEIGE = '#EFE7DC';
const IVORY = '#F9F7F4';
const CREAM = '#F4EFE8';
const TAUPE = '#8A7665';
const BROWN = '#4F3E31';

const articles = [
  {
    id: 1,
    category: 'Xu hướng',
    title: 'Phong cách công sở tối giản — Xu hướng không thể thiếu năm 2026',
    excerpt: 'Sự tối giản trong thời trang công sở không có nghĩa là nhàm chán. Hãy cùng HOAIPHAM khám phá cách phối đồ tinh tế với những tông màu trung tính và đường cắt thanh lịch.',
    date: '15 tháng 6, 2026',
    readTime: '5 phút đọc',
    image: imgEditorial,
    featured: true,
  },
  {
    id: 2,
    category: 'Bộ sưu tập',
    title: 'Ra mắt bộ sưu tập Thu Đông 2026 — Vẻ đẹp vượt thời gian',
    excerpt: 'Bộ sưu tập mới nhất của HOAIPHAM lấy cảm hứng từ kiến trúc tối giản và nghệ thuật thêu tay truyền thống, kết hợp chất liệu cao cấp với đường may tinh xảo.',
    date: '10 tháng 6, 2026',
    readTime: '4 phút đọc',
    image: imgHero,
    featured: false,
  },
  {
    id: 3,
    category: 'Phong cách sống',
    title: 'Nghệ thuật mặc đồ công sở cho người phụ nữ hiện đại',
    excerpt: 'Từ cuộc họp quan trọng đến sự kiện sau giờ làm, HOAIPHAM chia sẻ bí quyết xây dựng tủ đồ công sở linh hoạt nhưng không kém phần đẳng cấp.',
    date: '5 tháng 6, 2026',
    readTime: '6 phút đọc',
    image: imgProduct2,
    featured: false,
  },
  {
    id: 4,
    category: 'Thương hiệu',
    title: 'HOAIPHAM — Hành trình 8 năm kiến tạo phong cách Việt',
    excerpt: 'Nhìn lại chặng đường từ một xưởng may nhỏ đến thương hiệu thời trang công sở cao cấp được yêu thích, HOAIPHAM chia sẻ triết lý thiết kế và giá trị cốt lõi.',
    date: '1 tháng 6, 2026',
    readTime: '7 phút đọc',
    image: imgProduct1,
    featured: false,
  },
  {
    id: 5,
    category: 'Chất liệu',
    title: 'Bí quyết chọn vải cho trang phục công sở: chất lượng là đầu tư',
    excerpt: 'Chất liệu tốt không chỉ mang lại cảm giác thoải mái mà còn quyết định độ bền và dáng vẻ của bộ trang phục. HOAIPHAM hướng dẫn bạn nhận biết vải cao cấp.',
    date: '25 tháng 5, 2026',
    readTime: '5 phút đọc',
    image: imgProduct3,
    featured: false,
  },
  {
    id: 6,
    category: 'Sự kiện',
    title: 'HOAIPHAM Fashion Show — Sắp ra mắt tại TP. Hồ Chí Minh',
    excerpt: 'Chương trình trình diễn thời trang đặc biệt của HOAIPHAM sẽ diễn ra vào tháng 9 tại trung tâm Quận 1. Đăng ký ngay để nhận vé ưu tiên dành cho thành viên.',
    date: '20 tháng 5, 2026',
    readTime: '3 phút đọc',
    image: imgLookbook1,
    featured: false,
  },
];

const categories = ['Tất cả', 'Xu hướng', 'Bộ sưu tập', 'Phong cách sống', 'Thương hiệu', 'Chất liệu', 'Sự kiện'];

export function News({ onNavigate }: NewsProps) {
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <div className="min-h-screen" style={{ backgroundColor: IVORY, color: BROWN }}>
      <div className="h-[70px]" />

      {/* Hero header */}
      <section
        className="py-20 md:py-28 px-6 md:px-16 text-center"
        style={{ backgroundColor: BROWN }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div style={{ width: 40, height: 1, backgroundColor: GOLD, margin: '0 auto 24px' }} />
          <p
            className="text-[11px] tracking-[0.45em] uppercase mb-4"
            style={{ color: GOLD_LIGHT, fontFamily: 'var(--font-body)', fontWeight: 600 }}
          >
            Tin tức & Câu chuyện
          </p>
          <h1
            className="text-4xl md:text-6xl font-light mb-5"
            style={{ fontFamily: 'var(--font-heading)', color: BEIGE, letterSpacing: '0.05em' }}
          >
            Nhật ký HOAIPHAM
          </h1>
          <p
            className="text-sm max-w-md mx-auto leading-relaxed"
            style={{ color: 'rgba(239,231,220,0.6)', fontFamily: 'var(--font-body)', fontWeight: 300 }}
          >
            Cảm hứng thời trang, xu hướng và câu chuyện từ thế giới của chúng tôi.
          </p>
        </motion.div>
      </section>

      {/* Category filter */}
      <div
        className="sticky top-[108px] z-30 border-b overflow-x-auto"
        style={{ backgroundColor: 'rgba(249,247,244,0.97)', borderColor: 'rgba(176,139,87,0.15)', backdropFilter: 'blur(12px)' }}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-16">
          <div className="flex gap-8 py-4 whitespace-nowrap">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className="text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 pb-1 border-b-2"
                style={{
                  color: i === 0 ? GOLD : TAUPE,
                  borderColor: i === 0 ? GOLD : 'transparent',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-16 py-16 md:py-24">

        {/* Featured article */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="group grid md:grid-cols-2 gap-10 mb-20 cursor-pointer"
        >
          <div className="relative overflow-hidden aspect-[4/3] md:aspect-auto md:min-h-[420px]">
            <img
              src={featured.image}
              alt={featured.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="absolute top-4 left-4 px-3 py-1 text-[9px] tracking-[0.25em] uppercase font-semibold"
              style={{ backgroundColor: GOLD, color: IVORY, fontFamily: 'var(--font-body)' }}
            >
              Nổi bật
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p
              className="text-[11px] tracking-[0.3em] uppercase mb-4"
              style={{ color: GOLD, fontFamily: 'var(--font-body)', fontWeight: 600 }}
            >
              {featured.category}
            </p>
            <h2
              className="text-2xl md:text-3xl font-light mb-5 leading-snug"
              style={{ fontFamily: 'var(--font-heading)', color: BROWN, letterSpacing: '0.03em' }}
            >
              {featured.title}
            </h2>
            <p
              className="text-sm leading-relaxed mb-8"
              style={{ color: TAUPE, fontFamily: 'var(--font-body)', fontWeight: 300 }}
            >
              {featured.excerpt}
            </p>
            <div className="flex items-center gap-6 mb-8">
              <span className="flex items-center gap-2 text-[11px]" style={{ color: TAUPE, fontFamily: 'var(--font-body)' }}>
                <Calendar size={13} /> {featured.date}
              </span>
              <span className="flex items-center gap-2 text-[11px]" style={{ color: TAUPE, fontFamily: 'var(--font-body)' }}>
                <Clock size={13} /> {featured.readTime}
              </span>
            </div>
            <button
              className="flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase font-semibold transition-colors duration-300 self-start"
              style={{ color: GOLD, fontFamily: 'var(--font-body)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = BROWN; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = GOLD; }}
            >
              Đọc tiếp <ArrowRight size={14} />
            </button>
          </div>
        </motion.article>

        {/* Divider */}
        <div style={{ height: 1, backgroundColor: 'rgba(176,139,87,0.2)', marginBottom: '5rem' }} />

        {/* Article grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {rest.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[4/3] mb-5">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute top-3 left-3 px-2.5 py-1 text-[9px] tracking-[0.2em] uppercase font-semibold"
                  style={{ backgroundColor: 'rgba(79,62,49,0.85)', color: GOLD_LIGHT, fontFamily: 'var(--font-body)' }}
                >
                  {article.category}
                </div>
              </div>

              <h3
                className="text-base md:text-lg font-light mb-3 leading-snug group-hover:opacity-70 transition-opacity"
                style={{ fontFamily: 'var(--font-heading)', color: BROWN, letterSpacing: '0.02em' }}
              >
                {article.title}
              </h3>
              <p
                className="text-[13px] leading-relaxed mb-4 line-clamp-2"
                style={{ color: TAUPE, fontFamily: 'var(--font-body)', fontWeight: 300 }}
              >
                {article.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px]" style={{ color: TAUPE, fontFamily: 'var(--font-body)' }}>
                  <Calendar size={12} /> {article.date}
                </span>
                <button
                  className="text-[11px] tracking-[0.2em] uppercase flex items-center gap-1.5 transition-colors duration-300"
                  style={{ color: GOLD, fontFamily: 'var(--font-body)', fontWeight: 600 }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = BROWN; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = GOLD; }}
                >
                  Đọc <ArrowRight size={12} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Load more */}
        <div className="text-center mt-20">
          <button
            className="px-12 py-4 text-[11px] tracking-[0.3em] uppercase font-semibold transition-all duration-300"
            style={{ border: `1px solid ${GOLD}`, color: GOLD, fontFamily: 'var(--font-body)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = GOLD; (e.currentTarget as HTMLElement).style.color = IVORY; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; (e.currentTarget as HTMLElement).style.color = GOLD; }}
          >
            Xem thêm bài viết
          </button>
        </div>
      </div>
    </div>
  );
}
