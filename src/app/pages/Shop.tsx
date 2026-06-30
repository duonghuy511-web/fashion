import { useState, useEffect } from 'react';
import { ProductCard } from '../components/ProductCard';
import imgProduct1 from '@/imports/S_n_ph_m_n_i_b_t_1___Vest_nam_Classic_Taupe.jpeg';
import imgProduct2 from '@/imports/S_n_ph_m_n_i_b_t_2___B__peplum_n__thanh_l_ch.jpeg';
import imgProduct3 from '@/imports/S_n_ph_m_n_i_b_t_3____o_s__mi_l_a_cao_c_p.jpeg';
import imgProduct4 from '@/imports/S_n_ph_m_n_i_b_t_4___Qu_n_t_y__ng_su_ng_n_.jpeg';
import imgProduct5 from '@/imports/S_n_ph_m_n_i_b_t_5___T_i_x_ch_c_ng_s_.jpeg';
import imgEditorial from '@/imports/Editorial_Banner___nh_n_n_to_n_chi_u_ngang_.jpeg';
import { ChevronDown, SlidersHorizontal, X, Filter, Search, Heart, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ShopProps {
  onNavigate: (page: string, productId?: number) => void;
  language: 'EN' | 'ES';
}

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  hoverImage?: string;
  category: string;
  size: string[];
  color: string;
  material: string;
  description: string;
}

export function Shop({ onNavigate, language }: ShopProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const content = {
    EN: {
      title: 'Bộ sưu tập HOAIPHAM',
      subtitle: 'Thời trang công sở cao cấp',
      shopNow: 'Khám phá',
      filters: 'Bộ lọc',
      sortBy: 'Sắp xếp',
      category: 'Danh mục',
      all: 'Tất cả',
      women: 'Nữ giới',
      men: 'Nam giới',
      accessories: 'Phụ kiện',
      kids: 'Trẻ em',
      featured: 'Nổi bật',
      priceLowHigh: 'Giá: Thấp đến Cao',
      priceHighLow: 'Giá: Cao đến Thấp',
      newest: 'Mới nhất',
      products: 'Sản phẩm',
      clearFilters: 'Xóa bộ lọc',
      size: 'Kích cỡ',
      color: 'Màu sắc',
      priceRange: 'Khoảng giá',
      material: 'Chất liệu',
      quickView: 'Xem nhanh',
      addToCart: 'Thêm vào giỏ',
      searchPlaceholder: 'Tìm kiếm sản phẩm...',
      heroTitle: 'Phong cách thanh lịch',
      heroSubtitle: 'Thiết kế vượt thời gian dành cho người hiện đại',
      newArrivals: 'Mới nhất',
      bestSellers: 'Bán chạy',
      sale: 'Khuyến mãi',
    },
    ES: {
      title: 'Bộ sưu tập HOAIPHAM',
      subtitle: 'Thời trang công sở cao cấp',
      shopNow: 'Khám phá',
      filters: 'Bộ lọc',
      sortBy: 'Sắp xếp',
      category: 'Danh mục',
      all: 'Tất cả',
      women: 'Nữ giới',
      men: 'Nam giới',
      accessories: 'Phụ kiện',
      kids: 'Trẻ em',
      featured: 'Nổi bật',
      priceLowHigh: 'Giá: Thấp đến Cao',
      priceHighLow: 'Giá: Cao đến Thấp',
      newest: 'Mới nhất',
      products: 'Sản phẩm',
      clearFilters: 'Xóa bộ lọc',
      size: 'Kích cỡ',
      color: 'Màu sắc',
      priceRange: 'Khoảng giá',
      material: 'Chất liệu',
      quickView: 'Xem nhanh',
      addToCart: 'Thêm vào giỏ',
      searchPlaceholder: 'Tìm kiếm sản phẩm...',
      heroTitle: 'Phong cách thanh lịch',
      heroSubtitle: 'Thiết kế vượt thời gian dành cho người hiện đại',
      newArrivals: 'Mới nhất',
      bestSellers: 'Bán chạy',
      sale: 'Khuyến mãi',
    },
  };

  const t = content[language];

  // HOAIPHAM office fashion products
  const allProducts: Product[] = [
    {
      id: 1,
      name: 'Vest nam Classic Taupe',
      price: 133,
      image: imgProduct1,
      hoverImage: imgProduct1,
      category: 'Men',
      size: ['XS', 'S', 'M', 'L'],
      color: 'Kem',
      material: 'Wool blend',
      description: 'Vest nữ cao cấp thiết kế thanh lịch cho công sở'
    },
    {
      id: 2,
      name: 'Bộ peplum nữ thanh lịch',
      price: 119,
      image: imgProduct2,
      hoverImage: imgProduct2,
      category: 'Women',
      size: ['S', 'M', 'L', 'XL'],
      color: 'Nâu',
      material: 'Len cao cấp',
      description: 'Blazer nam cắt may tinh tế, phong cách lịch lãm'
    },
    {
      id: 3,
      name: 'Áo sơ mi lụa cao cấp',
      price: 81,
      image: imgProduct3,
      hoverImage: imgProduct3,
      category: 'Women',
      size: ['One Size'],
      color: 'Cognac',
      material: 'Da thật',
      description: 'Túi xách da cao cấp với khóa vàng sang trọng'
    },
    {
      id: 4,
      name: 'Quần tây ống suông nữ',
      price: 69,
      image: imgProduct4,
      hoverImage: imgProduct4,
      category: 'Women',
      size: ['XS', 'S', 'M', 'L', 'XL'],
      color: 'Kem',
      material: 'Lụa',
      description: 'Áo peplum thiết kế độc đáo, tôn dáng người mặc'
    },
    {
      id: 5,
      name: 'Túi xách công sở cao cấp',
      price: 92,
      image: imgProduct5,
      hoverImage: imgProduct5,
      category: 'Accessories',
      size: ['XS', 'S', 'M', 'L'],
      color: 'Camel',
      material: 'Dạ cao cấp',
      description: 'Áo khoác dạ cắt đứng dáng, sang trọng và ấm áp'
    },
    {
      id: 6,
      name: 'Phụ kiện văn phòng',
      price: 46,
      image: imgProduct5,
      hoverImage: imgProduct5,
      category: 'Accessories',
      size: ['One Size'],
      color: 'Nâu',
      material: 'Da thật',
      description: 'Phụ kiện công sở cao cấp, tinh tế và sang trọng'
    },
    {
      id: 7,
      name: 'Áo sơ mi lụa nữ',
      price: 54,
      image: imgProduct3,
      hoverImage: imgProduct3,
      category: 'Women',
      size: ['S', 'M', 'L', 'XL'],
      color: 'Kem',
      material: 'Lụa cao cấp',
      description: 'Áo sơ mi lụa nữ mềm mại, tôn dáng thanh lịch'
    },
    {
      id: 8,
      name: 'Bộ peplum & chân váy',
      price: 119,
      image: imgProduct2,
      hoverImage: imgProduct2,
      category: 'Women',
      size: ['XS', 'S', 'M', 'L'],
      color: 'Be',
      material: 'Vải dệt cao cấp',
      description: 'Set áo peplum và chân váy công sở thanh lịch'
    },
    {
      id: 9,
      name: 'Quần ống rộng cao cấp',
      price: 79,
      image: imgProduct4,
      hoverImage: imgProduct4,
      category: 'Women',
      size: ['XS', 'S', 'M', 'L'],
      color: 'Xám',
      material: 'Vải dệt cao cấp',
      description: 'Quần ống rộng thời thượng, thoải mái và thanh lịch'
    },
    {
      id: 10,
      name: 'Vest nam công sở',
      price: 133,
      image: imgProduct1,
      hoverImage: imgProduct1,
      category: 'Men',
      size: ['M', 'L', 'XL'],
      color: 'Taupe',
      material: 'Len cao cấp',
      description: 'Vest nam cắt may tinh tế, phong thái lịch lãm'
    },
    {
      id: 11,
      name: 'Túi tote da cao cấp',
      price: 95,
      image: imgProduct5,
      hoverImage: imgProduct5,
      category: 'Accessories',
      size: ['One Size'],
      color: 'Taupe',
      material: 'Da thật',
      description: 'Túi tote da cao cấp, dung tích lớn cho ngày làm việc'
    },
    {
      id: 12,
      name: 'Áo blazer nữ thanh lịch',
      price: 108,
      image: imgProduct2,
      hoverImage: imgProduct2,
      category: 'Women',
      size: ['XS', 'S', 'M'],
      color: 'Be',
      material: 'Vải dệt cao cấp',
      description: 'Áo blazer nữ tôn dáng, phong cách đẳng cấp'
    },
  ];

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Filter products based on selections
  const filteredProducts = allProducts.filter((product) => {
    if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
    
    if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !product.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    
    if (selectedSizes.length > 0 && !selectedSizes.some(size => product.size.includes(size))) return false;
    
    if (selectedColors.length > 0 && !selectedColors.includes(product.color)) return false;
    
    if (selectedMaterials.length > 0 && !selectedMaterials.includes(product.material)) return false;
    
    if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
    
    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'priceLowHigh':
        return a.price - b.price;
      case 'priceHighLow':
        return b.price - a.price;
      case 'newest':
        return b.id - a.id;
      default:
        return 0;
    }
  });

  const handleSizeToggle = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) 
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  const handleColorToggle = (color: string) => {
    setSelectedColors(prev =>
      prev.includes(color)
        ? prev.filter(c => c !== color)
        : [...prev, color]
    );
  };

  const handleMaterialToggle = (material: string) => {
    setSelectedMaterials(prev =>
      prev.includes(material)
        ? prev.filter(m => m !== material)
        : [...prev, material]
    );
  };

  const clearAllFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedMaterials([]);
    setPriceRange([0, 2000]);
    setSelectedCategory('all');
  };

  const toggleWishlist = (productId: number) => {
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Loading skeleton
  const LoadingSkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-16">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="bg-gray-100 h-[400px] mb-4"></div>
          <div className="h-4 bg-gray-100 mb-2"></div>
          <div className="h-3 bg-gray-100 w-1/4"></div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div 
        className="relative h-[85vh] bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(79,62,49,0.35), rgba(79,62,49,0.5)), url(${imgEditorial})`,
          backgroundAttachment: 'fixed'
        }}
      >
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 flex items-center justify-center text-center text-white"
        >
          <div className="max-w-4xl px-6">
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="text-6xl md:text-8xl tracking-[0.2em] uppercase mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t.heroTitle}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="text-lg tracking-[0.3em] uppercase opacity-90 mb-12"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {t.heroSubtitle}
            </motion.p>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 1 }}
              className="border border-white/50 px-10 py-4 text-sm tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-500"
              style={{ fontFamily: 'var(--font-body)' }}
              onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            >
              {t.shopNow}
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-16 pt-20 pb-32">
        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-6 py-4 border border-black/10 text-sm tracking-wide placeholder-gray-400 focus:outline-none focus:border-black/30 transition-all"
              style={{ fontFamily: 'var(--font-body)' }}
            />
          </div>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h2 
                className="text-4xl md:text-5xl tracking-[0.15em] uppercase mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {t.title}
              </h2>
              <p 
                className="text-xs tracking-[0.3em] uppercase opacity-40"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {filteredProducts.length} {t.products}
              </p>
            </div>
            
            {/* Quick Categories */}
            <div className="flex gap-4 mt-4 md:mt-0">
              <button className="px-4 py-2 border border-black/20 text-xs tracking-[0.1em] uppercase hover:bg-black hover:text-white transition-all">
                {t.newArrivals}
              </button>
              <button className="px-4 py-2 border border-black/20 text-xs tracking-[0.1em] uppercase hover:bg-black hover:text-white transition-all">
                {t.bestSellers}
              </button>
              <button className="px-4 py-2 border border-black/20 text-xs tracking-[0.1em] uppercase hover:bg-black hover:text-white transition-all">
                {t.sale}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Main Layout with Sidebar and Content */}
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Desktop Filters Sidebar */}
          <motion.aside 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hidden lg:block w-64 flex-shrink-0"
          >
            <div className="sticky top-24 space-y-12">
              {/* Category Filter */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase mb-6 opacity-60" style={{ fontFamily: 'var(--font-body)' }}>
                  {t.category}
                </h3>
                <div className="space-y-3">
                  {['all', 'Women', 'Men', 'Accessories', 'Kids'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`block w-full text-left text-xs tracking-[0.1em] uppercase transition-all py-2 border-l-4 pl-4 ${
                        selectedCategory === cat
                          ? 'opacity-100 border-black'
                          : 'opacity-40 border-transparent hover:opacity-100 hover:border-black/30'
                      }`}
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {t[cat.toLowerCase() as keyof typeof t] || cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Filter */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase mb-6 opacity-60" style={{ fontFamily: 'var(--font-body)' }}>
                  {t.size}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['XS', 'S', 'M', 'L', 'XL', 'One Size'].map((size) => (
                    <button
                      key={size}
                      onClick={() => handleSizeToggle(size)}
                      className={`w-12 h-12 text-xs tracking-wide transition-all border ${
                        selectedSizes.includes(size)
                          ? 'bg-black text-white border-black'
                          : 'border-black/10 hover:border-black/30'
                      }`}
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase mb-6 opacity-60" style={{ fontFamily: 'var(--font-body)' }}>
                  {t.color}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {[
                    { name: 'Black', color: '#000000' },
                    { name: 'White', color: '#FFFFFF' },
                    { name: 'Navy', color: '#1E3A5F' },
                    { name: 'Camel', color: '#C19A6B' },
                    { name: 'Ivory', color: '#FFFFF0' },
                    { name: 'Silver', color: '#C0C0C0' },
                    { name: 'Gold', color: '#D4AF37' },
                    { name: 'Cognac', color: '#834333' },
                  ].map((color) => (
                    <button
                      key={color.name}
                      onClick={() => handleColorToggle(color.name)}
                      className={`group relative w-8 h-8 rounded-full border-2 transition-all ${
                        selectedColors.includes(color.name)
                          ? 'border-black scale-110'
                          : 'border-black/10 hover:border-black/30'
                      }`}
                      title={color.name}
                    >
                      <div 
                        className="w-full h-full rounded-full"
                        style={{ backgroundColor: color.color }}
                      />
                      {selectedColors.includes(color.name) && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase mb-6 opacity-60" style={{ fontFamily: 'var(--font-body)' }}>
                  {t.priceRange}
                </h3>
                <div className="space-y-6">
                  <div className="relative pt-1">
                    <input
                      type="range"
                      min="0"
                      max="2000"
                      step="10"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="absolute w-full h-1 bg-transparent appearance-none pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:rounded-full"
                    />
                    <input
                      type="range"
                      min="0"
                      max="2000"
                      step="10"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="absolute w-full h-1 bg-transparent appearance-none pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:rounded-full"
                    />
                    <div className="h-1 bg-black/10"></div>
                  </div>
                  <div className="flex justify-between text-xs tracking-[0.1em] uppercase">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Material Filter */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase mb-6 opacity-60" style={{ fontFamily: 'var(--font-body)' }}>
                  {t.material}
                </h3>
                <div className="space-y-3">
                  {['Silk', 'Cashmere', 'Wool', 'Leather', 'Cotton', 'Linen'].map((material) => (
                    <label
                      key={material}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <div className="relative w-4 h-4 border border-black/20 group-hover:border-black transition-colors">
                        <input
                          type="checkbox"
                          checked={selectedMaterials.includes(material)}
                          onChange={() => handleMaterialToggle(material)}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        {selectedMaterials.includes(material) && (
                          <div className="absolute inset-0 bg-black flex items-center justify-center">
                            <div className="w-2 h-2 bg-white"></div>
                          </div>
                        )}
                      </div>
                      <span
                        className="text-xs tracking-[0.1em] opacity-60 group-hover:opacity-100 transition-opacity"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {material}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters Button */}
              {(selectedSizes.length > 0 || selectedColors.length > 0 || selectedMaterials.length > 0 || priceRange[0] > 0 || priceRange[1] < 2000) && (
                <button
                  onClick={clearAllFilters}
                  className="text-xs tracking-[0.2em] uppercase opacity-60 hover:opacity-100 transition-opacity pt-6 border-t border-black/10"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {t.clearFilters}
                </button>
              )}
            </div>
          </motion.aside>

          {/* Main Content Area */}
          <div className="flex-1">
            {/* Mobile Filter Bar - Sticky */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:hidden sticky top-20 z-30 bg-white py-4 border-b border-black/10 mb-8"
            >
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  <Filter size={14} />
                  {t.filters}
                  {(selectedSizes.length > 0 || selectedColors.length > 0 || selectedMaterials.length > 0) && (
                    <span className="w-2 h-2 bg-black rounded-full"></span>
                  )}
                </button>

                {/* Mobile Sort Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
                    className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {t.sortBy}
                    <ChevronDown size={14} className={`transition-transform ${sortDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <AnimatePresence>
                    {sortDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 top-full mt-2 bg-white border border-black/10 min-w-[200px] shadow-lg z-40"
                      >
                        {['featured', 'newest', 'priceLowHigh', 'priceHighLow'].map((sort) => (
                          <button
                            key={sort}
                            onClick={() => {
                              setSortBy(sort);
                              setSortDropdownOpen(false);
                            }}
                            className={`block w-full text-left text-xs tracking-[0.1em] uppercase px-4 py-3 transition-all hover:bg-black/5 ${
                              sortBy === sort ? 'bg-black/5' : ''
                            }`}
                            style={{ fontFamily: 'var(--font-body)' }}
                          >
                            {t[sort as keyof typeof t]}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Category Navigation Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mb-12 overflow-x-auto"
            >
              <div className="flex gap-8 md:gap-12 border-b border-black/10 pb-6 min-w-max">
                {['all', 'Women', 'Men', 'Accessories', 'Kids'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className="relative group"
                  >
                    <span
                      className={`text-xs md:text-sm tracking-[0.2em] uppercase transition-all whitespace-nowrap ${
                        selectedCategory === cat
                          ? 'opacity-100'
                          : 'opacity-30 hover:opacity-60'
                      }`}
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {t[cat.toLowerCase() as keyof typeof t] || cat}
                    </span>
                    {selectedCategory === cat && (
                      <motion.div
                        layoutId="activeCategory"
                        className="absolute -bottom-6 left-0 right-0 h-[2px] bg-black"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Desktop Sort Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="hidden lg:flex justify-between items-center mb-12"
            >
              <div className="text-xs tracking-[0.2em] uppercase opacity-40">
                {sortedProducts.length} {t.products.toLowerCase()}
              </div>
              
              <div className="relative">
                <button
                  onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
                  className="flex items-center gap-3 text-xs tracking-[0.15em] uppercase opacity-60 hover:opacity-100 transition-opacity"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  <span>{t.sortBy}: {t[sortBy as keyof typeof t]}</span>
                  <ChevronDown size={14} className={`transition-transform ${sortDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {sortDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-full mt-4 bg-white border border-black/10 min-w-[240px] shadow-lg z-40"
                      onMouseLeave={() => setSortDropdownOpen(false)}
                    >
                      {['featured', 'newest', 'priceLowHigh', 'priceHighLow'].map((sort) => (
                        <button
                          key={sort}
                          onClick={() => {
                            setSortBy(sort);
                            setSortDropdownOpen(false);
                          }}
                          className={`block w-full text-left text-xs tracking-[0.1em] uppercase px-6 py-4 transition-all hover:bg-black/5 ${
                            sortBy === sort ? 'bg-black/5 border-l-2 border-black' : 'border-l-2 border-transparent'
                          }`}
                          style={{ fontFamily: 'var(--font-body)' }}
                        >
                          {t[sort as keyof typeof t]}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Mobile Filter Panel */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                  className="lg:hidden mb-12 overflow-hidden"
                >
                  <div className="bg-[#FAFAFA] border border-black/5 p-8">
                    <div className="flex justify-between items-center mb-8">
                      <h3 className="text-xs tracking-[0.2em] uppercase opacity-60">{t.filters}</h3>
                      <button
                        onClick={() => setShowFilters(false)}
                        className="flex items-center gap-2 text-xs tracking-wider uppercase opacity-30 hover:opacity-100"
                      >
                        <X size={12} />
                        {t.clearFilters}
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-xs tracking-[0.15em] uppercase mb-4 opacity-60">Size</h4>
                        <div className="flex flex-wrap gap-2">
                          {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                            <button
                              key={size}
                              onClick={() => handleSizeToggle(size)}
                              className={`w-10 h-10 text-xs border ${
                                selectedSizes.includes(size)
                                  ? 'bg-black text-white border-black'
                                  : 'border-black/10'
                              }`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-xs tracking-[0.15em] uppercase mb-4 opacity-60">Color</h4>
                        <div className="flex flex-wrap gap-2">
                          {['Black', 'White', 'Navy', 'Camel'].map((color) => (
                            <button
                              key={color}
                              onClick={() => handleColorToggle(color)}
                              className={`w-8 h-8 rounded-full border-2 ${
                                selectedColors.includes(color)
                                  ? 'border-black'
                                  : 'border-black/10'
                              }`}
                              style={{ backgroundColor: color.toLowerCase() }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={clearAllFilters}
                      className="w-full mt-8 py-3 border border-black/20 text-xs tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all"
                    >
                      {t.clearFilters}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Product Grid */}
            {isLoading ? (
              <LoadingSkeleton />
            ) : sortedProducts.length > 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-x-8 gap-y-16"
              >
                {sortedProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: index * 0.05,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    className="group relative"
                  >
                    {/* Product Card */}
                    <div className="relative overflow-hidden bg-gray-50">
                      {/* Image Container */}
                      <div className="relative h-[500px] overflow-hidden">
                        {/* Main Image */}
                        <motion.img
                          src={product.image}
                          alt={product.name}
                          className="absolute inset-0 w-full h-full object-cover"
                          initial={{ scale: 1 }}
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.6 }}
                        />
                        
                        {/* Hover Image */}
                        {product.hoverImage && (
                          <motion.img
                            src={product.hoverImage}
                            alt={product.name}
                            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          />
                        )}
                        
                        {/* Wishlist Button */}
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all z-10"
                        >
                          <Heart 
                            size={18} 
                            className={wishlist.includes(product.id) ? 'fill-red-500 stroke-red-500' : ''}
                          />
                        </button>
                        
                        {/* Quick View Overlay */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          className="absolute inset-0 bg-black/20 flex items-center justify-center"
                        >
                          <button
                            onClick={() => onNavigate('product', product.id)}
                            className="bg-white text-black px-8 py-3 text-xs tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                          >
                            {t.quickView}
                          </button>
                        </motion.div>
                      </div>
                      
                      {/* Product Info */}
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-sm tracking-[0.1em] uppercase" style={{ fontFamily: 'var(--font-body)' }}>
                            {product.name}
                          </h3>
                          <span className="text-sm tracking-wide">${product.price}</span>
                        </div>
                        <p className="text-xs opacity-50 mb-4">{product.material}</p>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => onNavigate('product', product.id)}
                            className="flex-1 border border-black py-2 text-xs tracking-[0.1em] uppercase hover:bg-black hover:text-white transition-all"
                          >
                            {t.quickView}
                          </button>
                          <button className="p-2 border border-black hover:bg-black hover:text-white transition-all">
                            <ShoppingBag size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <p className="text-lg tracking-[0.1em] uppercase opacity-50" style={{ fontFamily: 'var(--font-body)' }}>
                  No products found matching your criteria
                </p>
                <button
                  onClick={clearAllFilters}
                  className="mt-6 border border-black/20 px-6 py-3 text-xs tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all"
                >
                  {t.clearFilters}
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}