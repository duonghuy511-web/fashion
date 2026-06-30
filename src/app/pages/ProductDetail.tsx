import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Truck, RefreshCw, Shield, ArrowLeft, Plus, Minus } from 'lucide-react';
import imgProduct1 from '@/imports/S_n_ph_m_n_i_b_t_1___Vest_nam_Classic_Taupe.jpeg';
import imgProduct2 from '@/imports/S_n_ph_m_n_i_b_t_2___B__peplum_n__thanh_l_ch.jpeg';
import imgProduct3 from '@/imports/S_n_ph_m_n_i_b_t_3____o_s__mi_l_a_cao_c_p.jpeg';
import imgProduct4 from '@/imports/S_n_ph_m_n_i_b_t_4___Qu_n_t_y__ng_su_ng_n_.jpeg';
import imgProduct5 from '@/imports/S_n_ph_m_n_i_b_t_5___T_i_x_ch_c_ng_s_.jpeg';
import imgLookbook1 from '@/imports/Lookbook_1.jpeg';
import imgLookbook2 from '@/imports/Lookbook_2.jpeg';
import imgHero from '@/imports/Hero_Banner.jpeg';

const GOLD = '#B08B57';
const GOLD_LIGHT = '#C9A96E';
const BEIGE = '#EFE7DC';
const IVORY = '#F9F7F4';
const CREAM = '#F4EFE8';
const TAUPE = '#8A7665';
const BROWN = '#4F3E31';

interface ProductDetailProps {
  productId: number;
  onNavigate: (page: string, productId?: number) => void;
  onAddToCart: () => void;
  language: 'EN' | 'ES';
}

// Danh sách sản phẩm — khớp với Shop.tsx
const PRODUCTS: Record<number, {
  name: string;
  price: string;
  category: string;
  images: string[];
  sizes: string[];
  description: string;
  details: string;
  material: string;
}> = {
  1: {
    name: 'Vest nam Classic Taupe',
    price: '3.200.000 ₫',
    category: 'Nam giới',
    images: [imgProduct1, imgHero, imgLookbook1],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Vest nam cao cấp với tông màu taupe cổ điển, được may đo tỉ mỉ từ len cao cấp. Đường cắt tinh tế tôn lên vóc dáng người mặc, phù hợp cho môi trường công sở chuyên nghiệp và các sự kiện trang trọng.',
    details: '90% Len • 10% Lụa • Vệ sinh khô • Sản xuất tại Việt Nam • Có lót trong • Khóa nút',
    material: 'Len cao cấp',
  },
  2: {
    name: 'Bộ peplum nữ thanh lịch',
    price: '2.850.000 ₫',
    category: 'Nữ giới',
    images: [imgProduct2, imgLookbook2, imgProduct3],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Bộ áo peplum kết hợp chân váy midi tôn dáng hoàn hảo với thiết kế độc đáo và nút ngọc trai sang trọng. Chất liệu mềm mại, thoáng mát, mang lại sự tự tin và thanh lịch cho người mặc.',
    details: '95% Polyester cao cấp • 5% Spandex • Giặt tay nhẹ • Sản xuất tại Việt Nam • Không phai màu',
    material: 'Polyester cao cấp',
  },
  3: {
    name: 'Áo sơ mi lụa cao cấp',
    price: '1.950.000 ₫',
    category: 'Nữ giới',
    images: [imgProduct3, imgProduct2, imgLookbook1],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Áo sơ mi lụa với thiết kế cổ V tinh tế và tay phồng nhẹ. Chất lụa cao cấp óng ánh nhẹ, thoáng mát và mềm mại. Phù hợp phối cùng quần tây hoặc chân váy công sở.',
    details: '100% Lụa tự nhiên • Vệ sinh khô hoặc giặt tay • Không vắt mạnh • Ủi nhiệt độ thấp',
    material: 'Lụa tự nhiên 100%',
  },
  4: {
    name: 'Quần tây ống suông nữ',
    price: '1.650.000 ₫',
    category: 'Nữ giới',
    images: [imgProduct4, imgProduct3, imgLookbook2],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Quần tây ống suông cao cấp với đường cắt thẳng dứt khoát, tôn chiều cao và tạo phong thái hiện đại. Chất vải dày dặn không nhăn, giữ dáng suốt ngày làm việc.',
    details: '70% Polyester • 28% Viscose • 2% Elastane • Giặt máy 30°C • Ủi phẳng nhẹ',
    material: 'Polyester & Viscose',
  },
  5: {
    name: 'Túi xách công sở cao cấp',
    price: '2.200.000 ₫',
    category: 'Phụ kiện',
    images: [imgProduct5, imgProduct2, imgHero],
    sizes: ['One Size'],
    description: 'Túi xách da tổng hợp cao cấp với khóa vàng sang trọng. Thiết kế cứng cáp, dung tích lớn chứa được laptop 13", sổ tay và các vật dụng cần thiết. Hoàn thiện bằng tay tỉ mỉ.',
    details: 'Da PU cao cấp • Lót vải • Ngăn laptop 13" • Khóa từ tính • Có dây đeo ngắn và dài',
    material: 'Da PU cao cấp',
  },
  6: {
    name: 'Túi xách công sở',
    price: '1.100.000 ₫',
    category: 'Phụ kiện',
    images: [imgProduct5, imgLookbook1, imgProduct2],
    sizes: ['One Size'],
    description: 'Túi xách công sở thiết kế tối giản sang trọng, phù hợp mọi trang phục. Chất da mềm, bền và dễ vệ sinh.',
    details: 'Da PU • Lót vải • Ngăn phụ • Khóa kéo',
    material: 'Da PU',
  },
  7: {
    name: 'Áo sơ mi lụa nữ',
    price: '1.300.000 ₫',
    category: 'Nữ giới',
    images: [imgProduct3, imgProduct4, imgLookbook2],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Áo sơ mi lụa mềm mại với thiết kế cổ tròn thanh lịch. Màu kem nhẹ nhàng dễ phối đồ, phù hợp mọi dịp.',
    details: '100% Lụa • Vệ sinh khô • Không ủi trực tiếp',
    material: 'Lụa',
  },
  8: {
    name: 'Bộ peplum & chân váy',
    price: '2.850.000 ₫',
    category: 'Nữ giới',
    images: [imgProduct2, imgProduct3, imgLookbook1],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Set áo peplum kết hợp chân váy bút chì, thiết kế đồng bộ tôn dáng hoàn hảo cho người phụ nữ hiện đại.',
    details: 'Vải dệt cao cấp • Giặt tay nhẹ • Ủi nhiệt độ thấp',
    material: 'Vải dệt cao cấp',
  },
  9: {
    name: 'Quần ống rộng cao cấp',
    price: '1.900.000 ₫',
    category: 'Nữ giới',
    images: [imgProduct4, imgLookbook2, imgProduct3],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Quần ống rộng thời thượng với đường gấp li trước tạo nếp sắc nét. Lưng cao tôn dáng, thoải mái suốt ngày dài.',
    details: '65% Polyester • 33% Viscose • 2% Elastane • Giặt máy 30°C',
    material: 'Polyester & Viscose',
  },
  10: {
    name: 'Vest nam công sở',
    price: '3.200.000 ₫',
    category: 'Nam giới',
    images: [imgProduct1, imgHero, imgLookbook1],
    sizes: ['M', 'L', 'XL', 'XXL'],
    description: 'Vest nam cổ điển với chất len cao cấp, đường cắt Slim Fit tôn dáng lịch lãm. Hoàn thiện thủ công tỉ mỉ.',
    details: '90% Len • 10% Lụa • Vệ sinh khô • Sản xuất tại Việt Nam',
    material: 'Len cao cấp',
  },
  11: {
    name: 'Túi tote da cao cấp',
    price: '2.280.000 ₫',
    category: 'Phụ kiện',
    images: [imgProduct5, imgProduct2, imgLookbook2],
    sizes: ['One Size'],
    description: 'Túi tote da cao cấp dung tích lớn, phù hợp cho ngày làm việc bận rộn. Quai da chắc chắn, thanh lịch.',
    details: 'Da PU cao cấp • Lót vải dù • Ngăn kéo khóa trong',
    material: 'Da PU cao cấp',
  },
  12: {
    name: 'Áo blazer nữ thanh lịch',
    price: '2.590.000 ₫',
    category: 'Nữ giới',
    images: [imgProduct2, imgLookbook1, imgProduct3],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Áo blazer nữ đơn hàng với cổ V tinh tế, tay dài cổ điển. Chất vải dày dặn, giữ form tốt suốt ngày.',
    details: 'Vải dệt cao cấp • Có lót • Khóa nút • Giặt tay hoặc vệ sinh khô',
    material: 'Vải dệt cao cấp',
  },
};

const RELATED = [
  { id: 2, img: imgProduct2, name: 'Bộ peplum nữ thanh lịch', price: '2.850.000 ₫' },
  { id: 3, img: imgProduct3, name: 'Áo sơ mi lụa cao cấp', price: '1.950.000 ₫' },
  { id: 5, img: imgProduct5, name: 'Túi xách công sở', price: '2.200.000 ₫' },
  { id: 4, img: imgProduct4, name: 'Quần tây ống suông', price: '1.650.000 ₫' },
];

export function ProductDetail({ productId, onNavigate, onAddToCart }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const product = PRODUCTS[productId] ?? PRODUCTS[1];
  const related = RELATED.filter(r => r.id !== productId).slice(0, 3);

  const handleAddToCart = () => {
    onAddToCart();
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: IVORY }}>
      <div className="h-[70px]" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 pt-10 pb-24">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-10 text-[11px] tracking-[0.2em] uppercase" style={{ color: TAUPE, fontFamily: 'var(--font-body)' }}>
          <button onClick={() => onNavigate('home')} className="hover:opacity-70 transition-opacity">Trang chủ</button>
          <span style={{ color: GOLD, opacity: 0.5 }}>/</span>
          <button onClick={() => onNavigate('shop')} className="hover:opacity-70 transition-opacity">Sản phẩm</button>
          <span style={{ color: GOLD, opacity: 0.5 }}>/</span>
          <span style={{ color: BROWN }}>{product.name}</span>
        </div>

        {/* Product main section */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-24">

          {/* ── ẢNH ── */}
          <div className="space-y-4">
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="aspect-[3/4] overflow-hidden"
              style={{ backgroundColor: BEIGE }}
            >
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover object-top"
              />
            </motion.div>

            {/* Thumbnails */}
            <div className="grid grid-cols-3 gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className="aspect-square overflow-hidden transition-all duration-300"
                  style={{
                    outline: selectedImage === i ? `2px solid ${GOLD}` : `1px solid rgba(176,139,87,0.2)`,
                    opacity: selectedImage === i ? 1 : 0.65,
                  }}
                >
                  <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          </div>

          {/* ── THÔNG TIN ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-8"
          >
            {/* Tên & giá */}
            <div>
              <p className="text-[11px] tracking-[0.35em] uppercase mb-3" style={{ color: GOLD, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                {product.category}
              </p>
              <h1
                className="font-light mb-4 leading-tight"
                style={{ fontFamily: 'var(--font-heading)', color: BROWN, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', letterSpacing: '0.04em' }}
              >
                {product.name}
              </h1>
              <p className="text-2xl font-light" style={{ fontFamily: 'var(--font-heading)', color: GOLD }}>
                {product.price}
              </p>
            </div>

            {/* Đường kẻ */}
            <div style={{ height: 1, backgroundColor: 'rgba(176,139,87,0.2)' }} />

            {/* Chọn size */}
            {product.sizes[0] !== 'One Size' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <p className="text-[11px] tracking-[0.3em] uppercase" style={{ color: BROWN, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                    Chọn kích cỡ
                  </p>
                  <button className="text-[11px] tracking-[0.15em] uppercase underline" style={{ color: TAUPE, fontFamily: 'var(--font-body)' }}>
                    Bảng size
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className="w-14 h-14 text-sm transition-all duration-200"
                      style={{
                        fontFamily: 'var(--font-body)',
                        backgroundColor: selectedSize === size ? BROWN : 'transparent',
                        color: selectedSize === size ? BEIGE : BROWN,
                        border: selectedSize === size ? `1px solid ${BROWN}` : `1px solid rgba(79,62,49,0.25)`,
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Số lượng */}
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase mb-4" style={{ color: BROWN, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                Số lượng
              </p>
              <div className="flex items-center gap-0" style={{ border: `1px solid rgba(79,62,49,0.25)`, width: 'fit-content' }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center transition-colors"
                  style={{ color: BROWN }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = BEIGE; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; }}
                >
                  <Minus size={14} strokeWidth={1.5} />
                </button>
                <span className="w-12 text-center text-sm" style={{ color: BROWN, fontFamily: 'var(--font-body)', borderLeft: `1px solid rgba(79,62,49,0.15)`, borderRight: `1px solid rgba(79,62,49,0.15)`, lineHeight: '48px' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center transition-colors"
                  style={{ color: BROWN }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = BEIGE; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; }}
                >
                  <Plus size={14} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Nút mua */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="flex-1 py-4 text-[11px] tracking-[0.3em] uppercase font-semibold transition-all duration-300"
                style={{
                  backgroundColor: addedToCart ? GOLD : BROWN,
                  color: BEIGE,
                  fontFamily: 'var(--font-body)',
                }}
              >
                {addedToCart ? '✓ Đã thêm vào giỏ' : 'Thêm vào giỏ hàng'}
              </motion.button>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="w-14 h-14 flex items-center justify-center transition-all duration-300"
                style={{
                  border: `1px solid rgba(79,62,49,0.25)`,
                  color: isFavorite ? GOLD : TAUPE,
                  backgroundColor: isFavorite ? CREAM : 'transparent',
                }}
              >
                <Heart size={18} strokeWidth={1.4} fill={isFavorite ? GOLD : 'none'} />
              </button>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('checkout')}
              className="w-full py-4 text-[11px] tracking-[0.3em] uppercase font-semibold transition-all duration-300"
              style={{
                border: `1px solid ${GOLD}`,
                color: GOLD,
                fontFamily: 'var(--font-body)',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = GOLD; (e.currentTarget as HTMLElement).style.color = IVORY; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; (e.currentTarget as HTMLElement).style.color = GOLD; }}
            >
              Mua ngay
            </motion.button>

            {/* Đường kẻ */}
            <div style={{ height: 1, backgroundColor: 'rgba(176,139,87,0.2)' }} />

            {/* Mô tả */}
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase mb-4" style={{ color: BROWN, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                Mô tả sản phẩm
              </p>
              <p className="text-sm leading-loose" style={{ color: TAUPE, fontFamily: 'var(--font-body)', fontWeight: 300 }}>
                {product.description}
              </p>
            </div>

            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase mb-4" style={{ color: BROWN, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                Chất liệu & Bảo quản
              </p>
              <p className="text-sm leading-loose" style={{ color: TAUPE, fontFamily: 'var(--font-body)', fontWeight: 300 }}>
                {product.details}
              </p>
            </div>

            {/* Cam kết */}
            <div className="grid grid-cols-3 gap-4 pt-2">
              {[
                { icon: Truck, label: 'Miễn phí giao hàng', desc: 'Toàn quốc' },
                { icon: RefreshCw, label: 'Đổi trả 30 ngày', desc: 'Dễ dàng' },
                { icon: Shield, label: 'Hàng chính hãng', desc: 'Cam kết' },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="text-center">
                  <div className="w-10 h-10 mx-auto mb-2 flex items-center justify-center" style={{ border: `1px solid rgba(176,139,87,0.3)` }}>
                    <Icon size={16} strokeWidth={1.2} style={{ color: GOLD }} />
                  </div>
                  <p className="text-[11px] font-semibold mb-0.5" style={{ color: BROWN, fontFamily: 'var(--font-body)' }}>{label}</p>
                  <p className="text-[10px]" style={{ color: TAUPE, fontFamily: 'var(--font-body)' }}>{desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sản phẩm liên quan */}
        <div>
          <div className="flex items-center gap-6 mb-10">
            <div style={{ height: 1, flex: 1, backgroundColor: 'rgba(176,139,87,0.2)' }} />
            <p className="text-[11px] tracking-[0.4em] uppercase" style={{ color: GOLD, fontFamily: 'var(--font-body)', fontWeight: 600 }}>
              Sản phẩm liên quan
            </p>
            <div style={{ height: 1, flex: 1, backgroundColor: 'rgba(176,139,87,0.2)' }} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {related.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => { onNavigate('product', r.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              >
                <div className="aspect-[3/4] overflow-hidden mb-4" style={{ backgroundColor: BEIGE }}>
                  <img
                    src={r.img}
                    alt={r.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="text-sm font-medium mb-1 group-hover:opacity-70 transition-opacity" style={{ color: BROWN, fontFamily: 'var(--font-body)' }}>
                  {r.name}
                </p>
                <p className="text-sm" style={{ color: GOLD, fontFamily: 'var(--font-heading)' }}>
                  {r.price}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
