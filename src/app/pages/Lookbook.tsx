import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import imgEditorial from '@/imports/Editorial_Banner___nh_n_n_to_n_chi_u_ngang_.jpeg';
import imgHero from '@/imports/Hero_Banner.jpeg';
import imgLookbook1 from '@/imports/Lookbook_1.jpeg';
import imgLookbook2 from '@/imports/Lookbook_2.jpeg';
import imgProduct1 from '@/imports/S_n_ph_m_n_i_b_t_1___Vest_nam_Classic_Taupe.jpeg';
import imgProduct2 from '@/imports/S_n_ph_m_n_i_b_t_2___B__peplum_n__thanh_l_ch.jpeg';
import imgProduct3 from '@/imports/S_n_ph_m_n_i_b_t_3____o_s__mi_l_a_cao_c_p.jpeg';
import imgProduct4 from '@/imports/S_n_ph_m_n_i_b_t_4___Qu_n_t_y__ng_su_ng_n_.jpeg';
import imgProduct5 from '@/imports/S_n_ph_m_n_i_b_t_5___T_i_x_ch_c_ng_s_.jpeg';
import imgPhuKien from '@/imports/Danh_m_c___Ph__Ki_n.jpeg';
import { Play, Pause, X, ShoppingBag, Eye } from 'lucide-react';

interface LookbookProps {
  language: 'EN' | 'ES';
}

type ViewMode = 'story' | 'shop';

interface ProductHotspot {
  id: number;
  x: number;
  y: number;
  product: {
    name: string;
    price: string;
    category: string;
    image: string;
  };
}

export function Lookbook({ language }: LookbookProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('story');
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  const content = {
    EN: {
      title: 'Vẻ đẹp vượt thời gian',
      subtitle: 'Bộ sưu tập Thu Đông 2026',
      description: 'Nơi sự tinh tế vượt thời gian gặp gỡ phong cách hiện đại. Thiết kế dành cho cuộc sống.',
      viewStory: 'Xem câu chuyện',
      shopLook: 'Mua sắm ngay',
      storyTitle: 'Thơ trong văn phòng',
      storyDescription: 'Trong những khoảnh khắc yên bình giữa nhịp sống đô thị, khám phá những thiết kế mang chủ ý và thanh lịch.',
      chapters: [
        {
          title: 'Buổi sáng thanh lịch',
          description: 'Ánh sáng sớm mai qua những hành lang văn phòng, phản chiếu trong những đường cắt tinh tế.'
        },
        {
          title: 'Giữa ngày phong thái',
          description: 'The sun at its zenith, reflected in bold textures and refined details.'
        },
        {
          title: 'Twilight Transitions',
          description: 'As day becomes night, layers transform with effortless sophistication.'
        }
      ],
      collections: [
        {
          title: 'Urban Elegance',
          description: 'Sophisticated pieces for the modern city dweller',
          items: ['Tailored Blazer', 'Silk Camisole', 'Wide-leg Trousers']
        },
        {
          title: 'Refined Minimalism',
          description: 'Less is more in this curated collection',
          items: ['Linen Dress', 'Structured Bag', 'Leather Sandals']
        },
        {
          title: 'Evening Glamour',
          description: 'Statement pieces for special occasions',
          items: ['Sequined Gown', 'Statement Earrings', 'Satin Clutch']
        },
      ],
      quote: "Fashion is architecture: it is a matter of proportions."
    },
    ES: {
      title: 'La Nueva Elegancia',
      subtitle: 'Primavera / Verano 2026',
      description: 'Donde la sofisticación atemporal se encuentra con la expresión contemporánea. Una colección diseñada para vivir.',
      viewStory: 'Ver Historia',
      shopLook: 'Comprar el Look',
      storyTitle: 'Poesía Urbana',
      storyDescription: 'En los momentos tranquilos entre los ritmos de la ciudad, descubre piezas que se mueven con intención y gracia.',
      chapters: [
        {
          title: 'Amanecer en la Ciudad',
          description: 'Luz matutina a través de cañones urbanos, capturada en siluetas a medida.'
        },
        {
          title: 'Resonancia del Mediodía',
          description: 'El sol en su cenit, reflejado en texturas audaces y detalles refinados.'
        },
        {
          title: 'Transiciones del Crepúsculo',
          description: 'A medida que el día se convierte en noche, las capas se transforman con sofisticación sin esfuerzo.'
        }
      ],
      collections: [
        {
          title: 'Elegancia Urbana',
          description: 'Piezas sofisticadas para el habitante moderno de la ciudad',
          items: ['Blazer a Medida', 'Camisola de Seda', 'Pantalones de Pierna Ancha']
        },
        {
          title: 'Minimalismo Refinado',
          description: 'Menos es más en esta colección curada',
          items: ['Vestido de Lino', 'Bolso Estructurado', 'Sandalias de Cuero']
        },
        {
          title: 'Glamour Nocturno',
          description: 'Piezas destacadas para ocasiones especiales',
          items: ['Vestido de Lentejuelas', 'Aretes Declarativos', 'Cartera de Satén']
        },
      ],
      quote: "La moda es arquitectura: es una cuestión de proporciones."
    },
  };

  const t = content[language];

  const cinematicImages = [
    {
      url: imgEditorial,
      type: 'hero' as const,
      hotspots: [
        { id: 1, x: 65, y: 40, product: { name: 'Vest nam Classic Taupe', price: '3.200.000 ₫', category: 'Nam giới', image: imgProduct1 } },
        { id: 2, x: 35, y: 60, product: { name: 'Túi xách công sở', price: '2.200.000 ₫', category: 'Phụ kiện', image: imgProduct5 } }
      ]
    },
    {
      url: imgLookbook1,
      type: 'story' as const,
      hotspots: [
        { id: 3, x: 50, y: 35, product: { name: 'Bộ peplum nữ thanh lịch', price: '2.850.000 ₫', category: 'Nữ giới', image: imgProduct2 } }
      ]
    },
    {
      url: imgLookbook2,
      type: 'story' as const,
      hotspots: [
        { id: 4, x: 40, y: 55, product: { name: 'Quần tây ống suông nữ', price: '1.650.000 ₫', category: 'Nữ giới', image: imgProduct4 } },
        { id: 5, x: 68, y: 30, product: { name: 'Áo sơ mi lụa cao cấp', price: '1.950.000 ₫', category: 'Nữ giới', image: imgProduct3 } }
      ]
    }
  ];

  const gridImages = [
    imgEditorial,
    imgHero,
    imgLookbook1,
    imgLookbook2,
    imgProduct2,
    imgPhuKien,
  ];

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const springY = useSpring(y, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.story-section');
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3) {
          setActiveSection(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleHotspotClick = (hotspotId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveHotspot(activeHotspot === hotspotId ? null : hotspotId);
  };

  return (
    <div className="relative min-h-screen bg-[#FAF9F6]">
      {/* View Mode Toggle */}
      <div className="fixed top-8 right-8 z-50 flex gap-2 bg-white/90 backdrop-blur-sm rounded-full p-1 shadow-lg">
        <button
          onClick={() => setViewMode('story')}
          className={`px-6 py-2 rounded-full text-sm transition-all duration-300 ${viewMode === 'story' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'}`}
        >
          <Eye className="w-4 h-4 inline-block mr-2" />
          {t.viewStory}
        </button>
        <button
          onClick={() => setViewMode('shop')}
          className={`px-6 py-2 rounded-full text-sm transition-all duration-300 ${viewMode === 'shop' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'}`}
        >
          <ShoppingBag className="w-4 h-4 inline-block mr-2" />
          {t.shopLook}
        </button>
      </div>

      {/* Hero Section with Parallax */}
      <section className="relative h-screen overflow-hidden" ref={heroRef}>
        <motion.div
          style={{ y: springY }}
          className="absolute inset-0"
        >
          <img
            src={cinematicImages[0].url}
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/5" />
        </motion.div>

        <div className="relative h-full flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-center text-white max-w-4xl mx-auto"
          >
            <p className="text-sm tracking-[0.3em] mb-6 opacity-80">{t.subtitle}</p>
            <h1 
              className="text-6xl md:text-8xl lg:text-9xl mb-6 leading-[0.9] tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t.title}
            </h1>
            <p className="text-lg md:text-xl max-w-xl mx-auto opacity-90 leading-relaxed">
              {t.description}
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-px h-16 bg-white/40">
            <div className="w-px h-8 bg-white" />
          </div>
        </motion.div>
      </section>

      {/* Story Chapters */}
      {viewMode === 'story' && (
        <>
          {/* Chapter Indicator */}
          <div className="fixed left-8 top-1/2 transform -translate-y-1/2 z-40 hidden md:block">
            <div className="flex flex-col gap-4">
              {t.chapters.map((chapter, index) => (
                <button
                  key={index}
                  onClick={() => {
                    document.querySelectorAll('.story-section')[index]?.scrollIntoView({
                      behavior: 'smooth'
                    });
                  }}
                  className="text-left group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-2 h-2 rounded-full transition-all duration-300 ${activeSection === index ? 'bg-black scale-125' : 'bg-gray-400 group-hover:bg-gray-600'}`} />
                    <span className={`text-sm transition-all duration-300 ${activeSection === index ? 'text-black font-medium' : 'text-gray-500 group-hover:text-gray-700'}`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className={`ml-5 transition-all duration-300 ${activeSection === index ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'}`}>
                    <p className="text-sm font-medium mb-1">{chapter.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Story Sections */}
          <div className="space-y-32 py-32">
            {cinematicImages.slice(1).map((image, index) => (
              <section key={index} className="story-section">
                <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
                  <div className={`flex flex-col lg:flex-row items-center gap-16 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    {/* Image with Hotspots */}
                    <div className="lg:w-1/2 relative">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1 }}
                        className="relative overflow-hidden rounded-lg"
                      >
                        <img
                          src={image.url}
                          alt={`Chapter ${index + 1}`}
                          className="w-full h-[600px] object-cover hover:scale-105 transition-transform duration-[2s]"
                        />
                        
                        {/* Hotspots */}
                        {image.hotspots.map((hotspot) => (
                          <React.Fragment key={hotspot.id}>
                            <button
                              onClick={(e) => handleHotspotClick(hotspot.id, e)}
                              className={`absolute w-6 h-6 rounded-full border-2 backdrop-blur-sm transition-all duration-300 ${activeHotspot === hotspot.id ? 'border-black bg-white/90 scale-125' : 'border-white bg-black/30 hover:scale-110 hover:border-black'}`}
                              style={{
                                left: `${hotspot.x}%`,
                                top: `${hotspot.y}%`,
                                transform: 'translate(-50%, -50%)'
                              }}
                            />
                            {/* Product Info Modal */}
                            {activeHotspot === hotspot.id && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="absolute bg-white rounded-lg shadow-2xl p-4 w-64 z-50"
                                style={{
                                  left: `${hotspot.x > 50 ? hotspot.x - 30 : hotspot.x + 10}%`,
                                  top: `${hotspot.y}%`,
                                  transform: 'translateY(-50%)'
                                }}
                              >
                                <div className="flex justify-between items-start mb-3">
                                  <div>
                                    <p className="text-xs text-gray-500 mb-1">{hotspot.product.category}</p>
                                    <h4 className="font-medium mb-1">{hotspot.product.name}</h4>
                                    <p className="text-lg font-semibold">{hotspot.product.price}</p>
                                  </div>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setActiveHotspot(null);
                                    }}
                                    className="text-gray-400 hover:text-black"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>
                                <img
                                  src={hotspot.product.image}
                                  alt={hotspot.product.name}
                                  className="w-full h-32 object-cover rounded mb-3"
                                />
                                <button className="w-full bg-black text-white py-2 rounded text-sm hover:bg-gray-800 transition-colors">
                                  Add to Cart
                                </button>
                              </motion.div>
                            )}
                          </React.Fragment>
                        ))}
                      </motion.div>
                    </div>

                    {/* Chapter Text */}
                    <div className="lg:w-1/2">
                      <motion.div
                        initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                      >
                        <div className="inline-block px-4 py-1 bg-gray-100 rounded-full text-sm mb-6">
                          Chapter {String(index + 1).padStart(2, '0')}
                        </div>
                        <h2 
                          className="text-4xl md:text-5xl mb-6 tracking-tight"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          {t.chapters[index].title}
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-md">
                          {t.chapters[index].description}
                        </p>
                        <div className="flex items-center gap-4">
                          <button className="text-sm border-b border-black pb-1 hover:opacity-60 transition-opacity">
                            Explore Collection
                          </button>
                          <button 
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="flex items-center gap-2 text-sm text-gray-500 hover:text-black transition-colors"
                          >
                            {isPlaying ? (
                              <>
                                <Pause className="w-4 h-4" />
                                Pause Film
                              </>
                            ) : (
                              <>
                                <Play className="w-4 h-4" />
                                Play Chapter
                              </>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>

          {/* Modular Grid - Shop View */}
          <section className="py-32">
            <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-center mb-16"
              >
                <h2 
                  className="text-4xl md:text-5xl mb-6 tracking-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  The Collection
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Every piece tells a story. Explore the complete collection.
                </p>
              </motion.div>

              {/* Modular Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {gridImages.map((img, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group relative overflow-hidden"
                  >
                    <img
                      src={img}
                      alt={`Collection ${index + 1}`}
                      className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-[2s]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                        <div className="flex justify-between items-end">
                          <div>
                            <h3 className="text-xl mb-2">
                              {t.collections[Math.floor(index / 2)]?.title || t.collections[0].title}
                            </h3>
                            <p className="text-sm opacity-90">
                              {t.collections[Math.floor(index / 2)]?.description || t.collections[0].description}
                            </p>
                          </div>
                          <button className="bg-white text-black px-6 py-2 text-sm rounded-full hover:bg-gray-100 transition-colors">
                            Shop Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Shop Mode View */}
      {viewMode === 'shop' && (
        <section className="py-32">
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {t.collections.map((collection, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="aspect-square overflow-hidden mb-6 rounded-lg">
                    <img
                      src={gridImages[index]}
                      alt={collection.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
                    />
                  </div>
                  <h3 className="text-xl mb-2">{collection.title}</h3>
                  <p className="text-gray-600 mb-4">{collection.description}</p>
                  <ul className="space-y-2 mb-6">
                    {collection.items.map((item, i) => (
                      <li key={i} className="text-sm border-b border-gray-100 pb-2 last:border-0">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button className="text-sm border-b border-black pb-1 hover:opacity-60 transition-opacity">
                    Shop Collection →
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quote Section */}
      <section className="py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="text-6xl md:text-7xl lg:text-8xl text-gray-100 mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
              &ldquo;
            </div>
            <blockquote 
              className="text-2xl md:text-3xl leading-relaxed mb-8 text-gray-800"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t.quote}
            </blockquote>
            <p className="text-sm tracking-wider text-gray-500">— Coco Chanel</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}