import { motion } from 'motion/react';
import { Shield, Heart, Leaf, Eye, ArrowRight } from 'lucide-react';
import imgHero from '@/imports/Hero_Banner.jpeg';
import imgEditorial from '@/imports/Editorial_Banner___nh_n_n_to_n_chi_u_ngang_.jpeg';
import imgProduct1 from '@/imports/S_n_ph_m_n_i_b_t_1___Vest_nam_Classic_Taupe.jpeg';
import imgProduct2 from '@/imports/S_n_ph_m_n_i_b_t_2___B__peplum_n__thanh_l_ch.jpeg';
import imgProduct3 from '@/imports/S_n_ph_m_n_i_b_t_3____o_s__mi_l_a_cao_c_p.jpeg';
import imgProduct4 from '@/imports/S_n_ph_m_n_i_b_t_4___Qu_n_t_y__ng_su_ng_n_.jpeg';
import imgLookbook1 from '@/imports/Lookbook_1.jpeg';

interface AboutProps {
  language: 'EN' | 'ES';
}

const GOLD = '#B08B57';
const GOLD_LIGHT = '#C9A96E';
const BEIGE = '#EFE7DC';
const IVORY = '#F9F7F4';
const CREAM = '#F4EFE8';
const TAUPE = '#8A7665';
const BROWN = '#4F3E31';
const BROWN_DARK = '#3A2D23';

export function About({ language }: AboutProps) {
  const pillars = [
    { icon: Shield, title: 'Chính trực', desc: 'Minh bạch trong từng quy trình, hoàn hảo trong từng kết quả' },
    { icon: Leaf, title: 'Bền vững', desc: 'Sản xuất có trách nhiệm, tạo nên di sản lâu dài' },
    { icon: Heart, title: 'Vượt thời gian', desc: 'Thiết kế vượt qua xu hướng, trường tồn qua năm tháng' },
    { icon: Eye, title: 'Tầm nhìn', desc: 'Rõ ràng trong ý tưởng, tinh tế trong từng đường nét' },
  ];

  const manifesto = [
    { word: 'Tinh tế', desc: 'Trong từng đường cắt' },
    { word: 'Đẳng cấp', desc: 'Vượt xu hướng nhất thời' },
    { word: 'Bản lĩnh', desc: 'Tôn vinh cá tính riêng' },
    { word: 'Bền vững', desc: 'Trường tồn theo thời gian' },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: IVORY }}>
      <div className="h-[70px]" />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden" style={{ height: '70vh', backgroundColor: BROWN }}>

        {/* Ảnh nền toàn màn hình */}
        <motion.img
          src={imgHero}
          alt="HOAIPHAM"
          className="absolute inset-0 w-full h-full object-cover object-center"
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />

        {/* Overlay nâu thương hiệu — đậm ở dưới, mờ ở trên */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${BROWN} 0%, rgba(79,62,49,0.6) 45%, rgba(79,62,49,0.15) 100%)`,
          }}
        />

        {/* Text — căn dưới-trái giống Shop/Lookbook */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute bottom-0 left-0 right-0 px-8 md:px-16 pb-14"
        >
          <div style={{ width: 40, height: 1, backgroundColor: GOLD, marginBottom: 20 }} />
          <p
            className="text-[11px] tracking-[0.45em] uppercase mb-4"
            style={{ color: GOLD_LIGHT, fontFamily: 'var(--font-body)', fontWeight: 600 }}
          >
            Câu chuyện thương hiệu
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 300,
              fontSize: 'clamp(2.6rem, 5vw, 4.8rem)',
              color: BEIGE,
              letterSpacing: '0.05em',
              lineHeight: 1.15,
              marginBottom: 16,
            }}
          >
            Về{' '}
            <span style={{ color: GOLD_LIGHT, fontStyle: 'italic' }}>HOAIPHAM</span>
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: '0.9rem',
              color: 'rgba(239,231,220,0.75)',
              maxWidth: 440,
            }}
          >
            Nơi phong cách gặp gỡ tinh tế — và vẻ đẹp trở thành vượt thời gian.
          </p>
        </motion.div>
      </section>

      {/* Stats bar ngay dưới hero — nền nâu liên tục */}
      <div className="py-10 px-8 md:px-16" style={{ backgroundColor: BROWN }}>
        <div className="max-w-[1400px] mx-auto flex gap-12 md:gap-20"
          style={{ borderTop: '1px solid rgba(176,139,87,0.2)', paddingTop: 28 }}
        >
          {[
            { num: '8+', label: 'Năm kinh nghiệm' },
            { num: '500+', label: 'Mẫu thiết kế' },
            { num: '50K+', label: 'Khách hàng' },
            { num: '100%', label: 'Thủ công Việt Nam' },
          ].map(({ num, label }) => (
            <div key={label}>
              <p className="text-2xl md:text-3xl font-light mb-1" style={{ color: GOLD_LIGHT, fontFamily: 'var(--font-heading)' }}>{num}</p>
              <p className="text-[10px] tracking-[0.25em] uppercase" style={{ color: 'rgba(239,231,220,0.4)', fontFamily: 'var(--font-body)' }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── CÂU CHUYỆN ── */}
      <section className="py-24 md:py-32 px-8 md:px-16" style={{ backgroundColor: IVORY }}>
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">

          {/* Ảnh */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={imgHero}
                alt="HOAIPHAM"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Khung trang trí */}
            <div
              className="absolute -bottom-5 -right-5 w-full h-full pointer-events-none"
              style={{ border: `1px solid rgba(176,139,87,0.35)`, zIndex: -1 }}
            />
            {/* Badge năm */}
            <div
              className="absolute top-6 right-6 px-4 py-2"
              style={{ backgroundColor: BROWN, border: `1px solid rgba(176,139,87,0.4)` }}
            >
              <p className="text-[11px] tracking-[0.3em] uppercase" style={{ color: GOLD_LIGHT, fontFamily: 'var(--font-body)' }}>Từ năm 2018</p>
            </div>
          </motion.div>

          {/* Nội dung */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
            viewport={{ once: true }}
          >
            <p className="text-[11px] tracking-[0.4em] uppercase mb-4" style={{ color: GOLD, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
              Nguồn gốc
            </p>
            <h2
              className="text-3xl md:text-4xl font-light mb-8"
              style={{ fontFamily: 'var(--font-heading)', color: BROWN, letterSpacing: '0.04em' }}
            >
              Câu chuyện thương hiệu
            </h2>

            <div
              className="pl-5 mb-8"
              style={{ borderLeft: `2px solid ${GOLD}` }}
            >
              <p
                className="text-lg md:text-xl font-light leading-relaxed"
                style={{ fontFamily: 'var(--font-heading)', color: BROWN, fontStyle: 'italic' }}
              >
                "HOAIPHAM là thương hiệu thời trang công sở cao cấp hướng đến vẻ đẹp vượt thời gian, kết hợp giữa đường cắt tinh tế, chất liệu chọn lọc và phong cách thanh lịch."
              </p>
            </div>

            <p
              className="text-sm md:text-base leading-relaxed"
              style={{ color: TAUPE, fontFamily: 'var(--font-body)', fontWeight: 300 }}
            >
              Được thành lập tại Việt Nam, HOAIPHAM ra đời từ niềm đam mê với thời trang công sở cao cấp. Chúng tôi tin rằng trang phục không chỉ là lớp vỏ bên ngoài — mà là ngôn ngữ của bản sắc, bản lĩnh và phong thái. Mỗi thiết kế HOAIPHAM là sự giao hòa giữa truyền thống may đo tinh xảo và cảm quan thẩm mỹ hiện đại.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── TRIẾT LÝ ── */}
      <section className="py-24 md:py-32 px-8 md:px-16" style={{ backgroundColor: CREAM }}>
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <p className="text-[11px] tracking-[0.4em] uppercase mb-4" style={{ color: GOLD, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
              Triết lý
            </p>
            <h2
              className="text-3xl md:text-5xl font-light"
              style={{ fontFamily: 'var(--font-heading)', color: BROWN, letterSpacing: '0.04em' }}
            >
              Những giá trị định hình chúng tôi
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
            {manifesto.map((item, index) => (
              <motion.div
                key={item.word}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center py-14 px-8"
                style={{ backgroundColor: index % 2 === 0 ? BEIGE : '#fff' }}
              >
                <p
                  className="text-4xl md:text-5xl font-light mb-4"
                  style={{ fontFamily: 'var(--font-heading)', color: BROWN, letterSpacing: '0.03em' }}
                >
                  {item.word}
                </p>
                <div style={{ width: 32, height: 1, backgroundColor: GOLD, margin: '0 auto 16px' }} />
                <p
                  className="text-[11px] tracking-[0.25em] uppercase"
                  style={{ color: TAUPE, fontFamily: 'var(--font-body)' }}
                >
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-16 max-w-2xl mx-auto"
          >
            <p
              className="text-lg md:text-xl leading-relaxed"
              style={{ fontFamily: 'var(--font-heading)', color: BROWN, fontWeight: 300, fontStyle: 'italic' }}
            >
              Chúng tôi tin vào vẻ đẹp của sự tối giản có chủ ý. Thiết kế HOAIPHAM không chỉ được mặc — chúng được sống.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── NGHỆ THUẬT MAY ĐO ── */}
      <section className="py-24 md:py-32 px-8 md:px-16" style={{ backgroundColor: IVORY }}>
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">

          {/* Nội dung */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-[11px] tracking-[0.4em] uppercase mb-4" style={{ color: GOLD, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
              Kỹ thuật
            </p>
            <h2
              className="text-3xl md:text-4xl font-light mb-8"
              style={{ fontFamily: 'var(--font-heading)', color: BROWN, letterSpacing: '0.04em' }}
            >
              Nghệ thuật may đo
            </h2>
            <p
              className="text-sm md:text-base leading-relaxed mb-10"
              style={{ color: TAUPE, fontFamily: 'var(--font-body)', fontWeight: 300 }}
            >
              Mỗi sản phẩm là cuộc đối thoại giữa bàn tay nghệ nhân và chất liệu. Từ lụa mềm mại đến dạ cao cấp, mọi lựa chọn đều có chủ đích. Mỗi đường may là một suy nghĩ. Mỗi nếp gấp là một câu chuyện.
            </p>

            <div className="space-y-4">
              {['Hoàn thiện thủ công', 'Kỹ thuật may couture', 'Chất liệu tự nhiên cao cấp', 'Bền đẹp qua nhiều năm'].map((detail, i) => (
                <motion.div
                  key={detail}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4"
                >
                  <div style={{ width: 24, height: 1, backgroundColor: GOLD, flexShrink: 0 }} />
                  <p className="text-sm" style={{ color: BROWN, fontFamily: 'var(--font-body)', fontWeight: 400 }}>{detail}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Grid ảnh */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-3"
          >
            {[imgProduct2, imgProduct3, imgProduct1, imgProduct4].map((img, i) => (
              <div
                key={i}
                className="overflow-hidden"
                style={{ aspectRatio: i === 0 ? '3/4' : i === 3 ? '3/4' : '1/1' }}
              >
                <img
                  src={img}
                  alt={`HOAIPHAM ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── GIÁ TRỊ CỐT LÕI ── */}
      <section className="py-24 md:py-32 px-8 md:px-16" style={{ backgroundColor: BROWN_DARK }}>
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-[11px] tracking-[0.4em] uppercase mb-4" style={{ color: GOLD_LIGHT, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
              Cam kết
            </p>
            <h2
              className="text-3xl md:text-5xl font-light"
              style={{ fontFamily: 'var(--font-heading)', color: BEIGE, letterSpacing: '0.04em' }}
            >
              Giá trị cốt lõi
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ backgroundColor: 'rgba(176,139,87,0.15)' }}>
            {pillars.map(({ icon: Icon, title, desc }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-10 md:p-12 group"
                style={{ backgroundColor: BROWN_DARK }}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center mb-7 transition-colors duration-300"
                  style={{ border: `1px solid rgba(176,139,87,0.4)` }}
                >
                  <Icon size={20} strokeWidth={1.2} style={{ color: GOLD }} />
                </div>
                <h3
                  className="text-lg font-light mb-3"
                  style={{ fontFamily: 'var(--font-heading)', color: BEIGE, letterSpacing: '0.06em' }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'rgba(239,231,220,0.55)', fontFamily: 'var(--font-body)', fontWeight: 300 }}
                >
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LOOKBOOK CTA ── */}
      <section className="relative overflow-hidden" style={{ height: '55vh' }}>
        <img src={imgLookbook1} alt="HOAIPHAM" className="absolute inset-0 w-full h-full object-cover" />
        {/* Overlay tối ở nửa trái để chữ rõ, không che toàn ảnh */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(58,45,35,0.88) 0%, rgba(58,45,35,0.55) 50%, rgba(58,45,35,0.1) 100%)' }}
        />
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative h-full flex items-center px-8 md:px-16"
        >
          <div className="max-w-lg">
            <p className="text-[11px] tracking-[0.4em] uppercase mb-5" style={{ color: GOLD_LIGHT, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
              Khám phá
            </p>
            <h2
              className="text-3xl md:text-5xl font-light mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-heading)', color: BEIGE, letterSpacing: '0.04em' }}
            >
              Vẻ đẹp vượt thời gian, phong cách định nghĩa bạn.
            </h2>
            <button
              className="flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase font-semibold transition-colors duration-300"
              style={{ color: GOLD_LIGHT, fontFamily: 'var(--font-body)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = BEIGE; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = GOLD_LIGHT; }}
            >
              Xem bộ sưu tập <ArrowRight size={14} />
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
