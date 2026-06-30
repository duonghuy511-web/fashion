import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Plus } from 'lucide-react';

interface PromoSetsProps {
  onNavigate: (page: string, productId?: number) => void;
  language: 'EN' | 'ES';
}

interface ProductSet {
  id: number;
  name: string;
  itemCount: number;
  originalPrice: number;
  discountedPrice: number;
  image: string;
  hoverImage?: string;
  category: string;
  items: string[];
}

// Mock sets data
const productSets: ProductSet[] = [
  {
    id: 1,
    name: 'Crystal Evening Collection',
    itemCount: 3,
    originalPrice: 699,
    discountedPrice: 559,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
    category: 'Jewelry',
    items: ['Crystal Necklace', 'Crystal Earrings', 'Crystal Ring'],
  },
  {
    id: 2,
    name: 'Silk Essentials Set',
    itemCount: 4,
    originalPrice: 849,
    discountedPrice: 679,
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=80',
    category: 'Accessories',
    items: ['Silk Scarf', 'Silk Pouch', 'Silk Sleep Mask', 'Silk Hair Tie'],
  },
  {
    id: 3,
    name: 'Pearl Elegance Bundle',
    itemCount: 3,
    originalPrice: 599,
    discountedPrice: 479,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
    category: 'Jewelry',
    items: ['Pearl Necklace', 'Pearl Bracelet', 'Pearl Studs'],
  },
  {
    id: 4,
    name: 'Leather Luxury Set',
    itemCount: 2,
    originalPrice: 1299,
    discountedPrice: 1039,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80',
    category: 'Accessories',
    items: ['Leather Handbag', 'Leather Wallet'],
  },
  {
    id: 5,
    name: 'Diamond Classics Collection',
    itemCount: 3,
    originalPrice: 1999,
    discountedPrice: 1599,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
    category: 'Jewelry',
    items: ['Diamond Ring', 'Diamond Pendant', 'Diamond Bracelet'],
  },
  {
    id: 6,
    name: 'Cashmere Comfort Bundle',
    itemCount: 4,
    originalPrice: 1499,
    discountedPrice: 1199,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
    category: 'Clothing',
    items: ['Cashmere Sweater', 'Cashmere Scarf', 'Cashmere Gloves', 'Cashmere Beanie'],
  },
];

export function PromoSets({ onNavigate, language }: PromoSetsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const content = {
    EN: {
      title: '20% OFF Sets',
      subtitle: 'Curated collections at exceptional value',
      badge: 'Limited Time',
      category: 'Category',
      all: 'All',
      jewelry: 'Jewelry',
      accessories: 'Accessories',
      clothing: 'Clothing',
      pieceSet: 'piece set',
      originalPrice: 'Original',
      save: 'Save 20%',
    },
    ES: {
      title: '20% DE DESCUENTO en Sets',
      subtitle: 'Colecciones curadas con valor excepcional',
      badge: 'Tiempo Limitado',
      category: 'Categoría',
      all: 'Todo',
      jewelry: 'Joyería',
      accessories: 'Accesorios',
      clothing: 'Ropa',
      pieceSet: 'piezas',
      originalPrice: 'Original',
      save: 'Ahorra 20%',
    },
  };

  const t = content[language];

  const categories = [
    { id: 'all', label: t.all },
    { id: 'Jewelry', label: t.jewelry },
    { id: 'Accessories', label: t.accessories },
    { id: 'Clothing', label: t.clothing },
  ];

  const filteredSets = selectedCategory === 'all'
    ? productSets
    : productSets.filter(set => set.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-[1400px] mx-auto text-center">
          {/* Limited Time Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-1.5 border border-black/10 text-[10px] tracking-[0.25em] uppercase">
              {t.badge}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[48px] md:text-[64px] tracking-wide mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm tracking-wide opacity-60 max-w-md mx-auto"
          >
            {t.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-y border-black/5 bg-white sticky top-[92px] z-40">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex items-center justify-center gap-8 py-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-[11px] tracking-[0.2em] uppercase transition-opacity ${
                  selectedCategory === cat.id
                    ? 'opacity-100 border-b-2 border-black pb-1'
                    : 'opacity-40 hover:opacity-70'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Sets Grid */}
      <section className="py-16 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
            {filteredSets.map((set, index) => (
              <SetCard
                key={set.id}
                set={set}
                index={index}
                onClick={() => onNavigate('product', set.id)}
                language={language}
                pieceSetLabel={t.pieceSet}
                originalLabel={t.originalPrice}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Set Card Component
interface SetCardProps {
  set: ProductSet;
  index: number;
  onClick: () => void;
  language: 'EN' | 'ES';
  pieceSetLabel: string;
  originalLabel: string;
}

function SetCard({ set, index, onClick, pieceSetLabel }: SetCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="group cursor-pointer"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[2/3] overflow-hidden bg-[#F8F8F8] mb-5">
        <motion.img
          src={isHovered && set.hoverImage ? set.hoverImage : set.image}
          alt={set.name}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.08 : 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Discount Badge */}
        <div className="absolute top-5 left-5 bg-black text-white px-3 py-1.5 text-[10px] tracking-[0.15em] uppercase">
          –20%
        </div>

        {/* Overlay on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0.1 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 bg-black pointer-events-none"
        />

        {/* Favorite Button */}
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute top-5 right-5 w-11 h-11 bg-white/95 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all"
        >
          <Heart
            size={16}
            strokeWidth={1.5}
            className={`transition-all ${isFavorite ? 'fill-black' : ''}`}
          />
        </motion.button>

        {/* Quick Add Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 left-0 right-0 p-6"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="w-full bg-white text-black py-4 text-xs tracking-[0.15em] uppercase hover:bg-black hover:text-white transition-all flex items-center justify-center gap-2 group/btn"
          >
            <Plus size={14} strokeWidth={1.5} className="group-hover/btn:rotate-90 transition-transform duration-300" />
            <span>Add Set</span>
          </button>
        </motion.div>
      </div>

      {/* Set Info */}
      <div className="space-y-2 px-1">
        <p className="text-[10px] tracking-[0.2em] uppercase opacity-30">
          {set.itemCount}-{pieceSetLabel}
        </p>
        <h3 className="text-sm tracking-wide opacity-90 group-hover:opacity-100 transition-opacity">
          {set.name}
        </h3>
        <div className="flex items-center gap-3">
          <p className="text-xs tracking-wider opacity-40 line-through">
            ${set.originalPrice.toFixed(2)}
          </p>
          <p className="text-xs tracking-wider opacity-90">
            ${set.discountedPrice.toFixed(2)}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
