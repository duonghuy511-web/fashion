import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Plus } from 'lucide-react';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  hoverImage?: string;
  category: string;
  onClick: () => void;
  language: 'EN' | 'ES';
}

export function ProductCard({
  id,
  name,
  price,
  image,
  hoverImage,
  category,
  onClick,
  language,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <motion.div
      className="group cursor-pointer"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container - Larger aspect ratio for premium feel */}
      <div className="relative aspect-[2/3] overflow-hidden bg-[#F8F8F8] mb-5">
        <motion.img
          src={isHovered && hoverImage ? hoverImage : image}
          alt={name}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.08 : 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Overlay on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0.1 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 bg-black pointer-events-none"
        />

        {/* Favorite Button - Minimal */}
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

        {/* Quick Add Button - Bottom overlay */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 left-0 right-0 p-6"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              // Add to cart logic would go here
            }}
            className="w-full py-4 text-xs tracking-[0.15em] uppercase transition-all flex items-center justify-center gap-2 group/btn"
            style={{ fontFamily: 'var(--font-body)', backgroundColor: '#4F3E31', color: '#EFE7DC' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = '#B08B57'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = '#4F3E31'; }}
          >
            <Plus size={14} strokeWidth={1.5} className="group-hover/btn:rotate-90 transition-transform duration-300" />
            <span>Thêm vào giỏ</span>
          </button>
        </motion.div>
      </div>

      {/* Product Info - Refined Typography */}
      <div className="space-y-2 px-1">
        <p 
          className="text-[10px] tracking-[0.2em] uppercase opacity-30" 
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {category}
        </p>
        <h3 
          className="text-sm tracking-wide opacity-90 group-hover:opacity-100 transition-opacity" 
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {name}
        </h3>
        <p
          className="text-xs tracking-wider"
          style={{ fontFamily: 'var(--font-heading)', color: '#B08B57', fontWeight: 500 }}
        >
          {(price * 24000).toLocaleString('vi-VN')} ₫
        </p>
      </div>
    </motion.div>
  );
}