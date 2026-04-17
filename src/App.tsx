/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ArrowRight, 
  Award, 
  TrendingUp, 
  DollarSign, 
  Truck, 
  Instagram, 
  Twitter, 
  Facebook,
  Phone,
  MapPin,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { 
  BRAND_NAME, 
  NAV_ITEMS, 
  PRODUCTS, 
  FEATURES, 
  TESTIMONIALS, 
  BRAND_ADDRESS, 
  DIRECTOR_NAME 
} from './constants.ts';
import { Product, CartItem } from './types.ts';
import { ScrollytellingHero } from './components/ScrollytellingHero';
import { ShopView } from './components/ShopView';
import { ProductDetailView } from './components/ProductDetailView';

// --- Components ---

const Preloader = ({ onFinish }: { onFinish: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 1000);
          return 100;
        }
        return prev + 1;
      });
    }, 20);
    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <motion.div
      exit={{ y: '-100%' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[10000] bg-brand-ink text-brand-beige flex flex-col items-center justify-center"
    >
      <div className="overflow-hidden mb-4">
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="text-4xl font-display font-bold tracking-[0.5em]"
        >
          STREE
        </motion.div>
      </div>
      <div className="w-64 h-[1px] bg-brand-beige/10 relative overflow-hidden">
        <motion.div
          animate={{ width: `${progress}%` }}
          className="absolute inset-y-0 left-0 bg-brand-amber"
        />
      </div>
      <div className="mt-4 font-mono text-[10px] tracking-widest opacity-40">
        LOADING EXPERIENCE {progress}%
      </div>
    </motion.div>
  );
};

const TextReveal = ({ children, className = "" }: { children: string; className?: string }) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.span
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
        className="block"
      >
        {children}
      </motion.span>
    </div>
  );
};

const Navbar = ({ 
  cartCount, 
  onOpenCart, 
  onNavigate 
}: { 
  cartCount: number; 
  onOpenCart: () => void;
  onNavigate: (view: 'home' | 'shop') => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Keep navbar transparent while in the hero section so it doesn't block the cinematic view.
      // We will trigger the solid navbar after user scrolls past a significant portion, 
      // or at least 100vh so the initial view is totally clear.
      setIsScrolled(window.scrollY > window.innerHeight);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-xl py-3 shadow-sm border-b border-brand-gray/20' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          onClick={() => onNavigate('home')}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl md:text-2xl font-display font-bold tracking-tighter text-brand-ink cursor-pointer"
        >
          STREE<span className="text-brand-amber">FASHION</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          <button 
            onClick={() => onNavigate('home')}
            className="text-[10px] uppercase tracking-[0.3em] font-bold hover:text-brand-amber transition-colors"
          >
            Home
          </button>
          <button 
            onClick={() => onNavigate('shop')}
            className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-amber hover:text-brand-ink transition-colors"
          >
            Shop All
          </button>
          <a href="#about" onClick={() => onNavigate('home')} className="text-[10px] uppercase tracking-[0.3em] font-bold hover:text-brand-amber transition-colors">About</a>
          <a href="#contact" onClick={() => onNavigate('home')} className="text-[10px] uppercase tracking-[0.3em] font-bold hover:text-brand-amber transition-colors">Contact</a>
          
          <motion.button 
            onClick={onOpenCart}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 relative ml-4"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-amber text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button onClick={onOpenCart} className="relative">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-amber text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-beige overflow-hidden border-t border-brand-gray"
          >
            <div className="flex flex-col p-6 space-y-6">
              <button onClick={() => { onNavigate('home'); setIsOpen(false); }} className="text-left text-lg font-display uppercase tracking-wider">Home</button>
              <button onClick={() => { onNavigate('shop'); setIsOpen(false); }} className="text-left text-lg font-display uppercase tracking-wider text-brand-amber">Shop All</button>
              <button onClick={() => { onNavigate('home'); setIsOpen(false); }} className="text-left text-lg font-display uppercase tracking-wider">About</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Helper Components ---

const ImgWithFade = ({ src, alt, className, onClick, ...props }: any) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {/* Skeleton / Shimmer placeholder while loading */}
      {!loaded && (
        <div className="absolute inset-0 bg-brand-gray/50 animate-pulse" />
      )}
      <motion.img 
        src={src}
        alt={alt}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: loaded ? 1 : 0, scale: loaded ? 1 : 1.05 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        onLoad={() => setLoaded(true)}
        className={className}
        onClick={onClick}
        {...props}
      />
    </>
  );
};

// Old Hero removed for ScrollytellingHero integration

const FeaturedCollection = ({ 
  onAddToCart,
  onExploreAll,
  onProductClick
}: { 
  onAddToCart: (product: Product) => void;
  onExploreAll: () => void;
  onProductClick: (product: Product) => void;
}) => {
  return (
    <section id="collection" className="py-24 md:py-40 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs uppercase tracking-[0.6em] font-light text-brand-amber mb-4 md:mb-6 block"
            >
              Curated Selection
            </motion.span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold tracking-tighter leading-none">
              <TextReveal>STREETWEAR</TextReveal>
              <TextReveal><span className="font-serif italic font-light text-brand-ink/40">ESSENTIALS</span></TextReveal>
            </h2>
          </div>
          <motion.button 
            onClick={onExploreAll}
            whileHover={{ x: 10 }}
            className="text-xs uppercase tracking-[0.3em] font-bold flex items-center mt-8 md:mt-0 group cursor-pointer"
          >
            Explore All Drops <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform duration-300" size={16} />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-16">
          {PRODUCTS.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="group"
            >
              <div className="relative overflow-hidden aspect-[3/4] bg-brand-gray mb-8 rounded-[2rem] shadow-sm hover:shadow-2xl transition-shadow duration-500 cursor-pointer">
                <ImgWithFade 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  onClick={() => onProductClick(product)}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex flex-col items-center justify-end bg-gradient-to-t from-brand-ink/80 to-transparent">
                  <motion.button 
                    onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-white text-brand-ink px-8 py-4 text-[10px] uppercase tracking-[0.2em] font-bold shadow-xl flex items-center justify-center space-x-2"
                  >
                    <ShoppingBag size={14} /> <span>Quick Add</span>
                  </motion.button>
                </div>
                {product.tag && (
                  <div className="absolute top-6 left-6 z-20">
                    <span className="bg-brand-amber text-white px-4 py-2 text-[10px] uppercase tracking-widest font-bold rounded-full">
                      {product.tag}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex justify-between items-end px-2 cursor-pointer" onClick={() => onProductClick(product)}>
                <div>
                  <h3 className="text-sm uppercase tracking-[0.2em] font-bold mb-2 group-hover:text-brand-amber transition-colors duration-300 line-clamp-1">{product.name}</h3>
                  <div className="flex items-center space-x-3 opacity-40">
                    <span className="text-[10px] uppercase tracking-widest">{product.category}</span>
                    <span className="w-1 h-1 bg-brand-ink rounded-full" />
                    <span className="text-[10px] uppercase tracking-widest">In Stock</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold font-display tracking-widest">₹{product.price.toLocaleString()}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutBrand = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section id="about" ref={containerRef} className="py-32 md:py-56 bg-brand-ink text-brand-beige overflow-hidden relative">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          {/* Left Column - Imagery */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              style={{ y: y1 }}
              className="rounded-3xl overflow-hidden aspect-[3/4] shadow-2xl relative z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800" 
                alt="Elegance" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div 
              style={{ y: y2 }}
              className="absolute -bottom-20 -right-10 w-2/3 rounded-3xl overflow-hidden aspect-square shadow-2xl z-20 border-8 border-brand-ink hidden md:block"
            >
              <img 
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=600" 
                alt="Detail" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-7 pt-12 lg:pt-0">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.2, delayChildren: 0.1 }
                }
              }}
            >
              <motion.span 
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
                className="text-xs uppercase tracking-[0.8em] text-brand-amber font-semibold mb-8 block"
              >
                The Heritage of Stree
              </motion.span>
              <motion.h2 
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }}
                className="text-5xl md:text-8xl font-display font-bold tracking-tighter leading-[0.85] mb-12"
              >
                MODERN <br />
                <span className="text-transparent font-outline" style={{ WebkitTextStroke: '1px var(--color-brand-beige)' }}>CRAFTSMANSHIP</span><br />
                MEETS VISION.
              </motion.h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}>
                  <h3 className="text-lg font-display font-bold uppercase tracking-widest mb-4 flex items-center">
                    <span className="w-8 h-[1px] bg-brand-amber mr-4" /> The Vision
                  </h3>
                  <p className="text-brand-beige/60 font-light leading-relaxed">
                    Founded in Suhela by Sanjay Verma, Stree Fashion began as an ambitious attempt to synthesize traditional luxury with the raw energy of modern streetwear. We don't just sell clothes; we curate a lifestyle for the bold.
                  </p>
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}>
                  <h3 className="text-lg font-display font-bold uppercase tracking-widest mb-4 flex items-center">
                    <span className="w-8 h-[1px] bg-brand-amber mr-4" /> The Standard
                  </h3>
                  <p className="text-brand-beige/60 font-light leading-relaxed">
                    Every thread, every seam, and every silhouette is exhaustively reviewed to ensure it meets our uncompromising standards of excellence and durability in the urban jungle.
                  </p>
                </motion.div>
              </div>

              <motion.div 
                variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { duration: 1 } } }}
                className="border-t border-brand-beige/10 pt-16 flex flex-wrap gap-12 md:gap-24"
              >
                <div>
                  <div className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-2">2023</div>
                  <div className="text-[10px] uppercase tracking-[0.4em] opacity-40">Establishment</div>
                </div>
                <div>
                  <div className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-2">Suhela</div>
                  <div className="text-[10px] uppercase tracking-[0.4em] opacity-40">Hometown Roots</div>
                </div>
                <div>
                  <div className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-2">∞</div>
                  <div className="text-[10px] uppercase tracking-[0.4em] opacity-40">Style Limits</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const iconMap: Record<string, any> = {
    award: <Award size={32} />,
    'trending-up': <TrendingUp size={32} />,
    'dollar-sign': <DollarSign size={32} />,
    truck: <Truck size={32} />
  };

  return (
    <section className="py-24 md:py-40 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-20 md:mb-32">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.6em] font-light text-brand-amber mb-6 md:mb-8 block"
          >
            THE STREE STANDARD
          </motion.span>
          <h2 className="text-4xl sm:text-6xl md:text-8xl font-display font-bold tracking-tighter mb-8 md:mb-10 leading-none">
            <TextReveal>UNCOMPROMISING</TextReveal>
            <TextReveal><span className="font-serif italic font-light text-brand-ink/30">LOGISTICS & DESIGN</span></TextReveal>
          </h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-brand-ink/60 font-light max-w-2xl mx-auto"
          >
            We redefine the retail experience through precision, speed, and an eye for the extraordinary.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {FEATURES.map((feature, idx) => (
            <motion.div 
              key={feature.id}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
              className="bg-brand-beige p-12 rounded-[3rem] border border-brand-gray hover:border-brand-amber transition-all duration-500 text-center group"
            >
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-10 shadow-sm group-hover:bg-brand-ink group-hover:text-white transition-all duration-700">
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {iconMap[feature.icon]}
                </motion.div>
              </div>
              <h3 className="text-xl font-display font-bold mb-6 uppercase tracking-tight">{feature.title}</h3>
              <p className="text-sm text-brand-ink/50 font-light leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductGallery = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scrollX = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section ref={containerRef} className="py-24 md:py-40 bg-brand-ink text-brand-beige overflow-hidden">
      <div className="container mx-auto px-6 mb-16 md:mb-32 relative">
        <h2 className="text-5xl md:text-9xl font-display font-bold tracking-tighter mb-4">
          <TextReveal>STREE</TextReveal>
          <TextReveal><span className="text-brand-amber">ARCHIVE</span></TextReveal>
        </h2>
        <motion.div 
          style={{ x: scrollX }}
          className="absolute -top-10 -right-20 text-[20vw] font-display font-black text-white/5 whitespace-nowrap z-0 pointer-events-none"
        >
          GALLERY VIBES 2024
        </motion.div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 px-4 md:px-6 h-[50vh] md:h-[90vh]">
        {[
          "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
          "https://images.unsplash.com/photo-1539109132314-3477524c8d35",
          "https://images.unsplash.com/photo-1509631179647-0177331693ae",
          "https://images.unsplash.com/photo-1483985988355-763728e1935b"
        ].map((url, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: i * 0.2, ease: [0.76, 0, 0.24, 1] }}
            className={`rounded-[3rem] overflow-hidden group ${i % 2 === 0 ? 'h-full mt-20' : 'h-[80%]'}`}
          >
            <motion.img 
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 1 }}
              src={`${url}?auto=format&fit=crop&q=80&w=600`} 
              className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700" 
              referrerPolicy="no-referrer"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] text-[20vw] font-display font-black whitespace-nowrap z-0 pointer-events-none">
        VOICES VOICES VOICES
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-12"
          >
            <div className="mb-8 flex justify-center">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-brand-beige">
                <img src={TESTIMONIALS[current].avatar} alt={TESTIMONIALS[current].name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
            <p className="text-2xl md:text-3xl font-serif italic font-light mb-8 leading-relaxed">
              "{TESTIMONIALS[current].content}"
            </p>
            <h4 className="text-xl font-display font-bold tracking-tighter uppercase">{TESTIMONIALS[current].name}</h4>
            <span className="text-xs uppercase tracking-[0.2em] text-brand-amber">{TESTIMONIALS[current].role}</span>
          </motion.div>

          <div className="flex justify-center items-center space-x-6">
            <button 
              onClick={() => setCurrent((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))}
              className="p-3 border border-brand-gray rounded-full hover:bg-brand-gray transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex space-x-2">
              {TESTIMONIALS.map((_, idx) => (
                <div 
                  key={idx}
                  className={`h-1 transition-all duration-300 ${idx === current ? 'w-8 bg-brand-amber' : 'w-2 bg-brand-gray'}`}
                />
              ))}
            </div>
            <button 
              onClick={() => setCurrent((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1))}
              className="p-3 border border-brand-gray rounded-full hover:bg-brand-gray transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-brand-beige">
      <div className="container mx-auto px-6">
        <div className="bg-white rounded-[2rem] md:rounded-[4rem] overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-2">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
            className="p-8 md:p-16 lg:p-20 flex flex-col justify-center"
          >
            <motion.span 
              variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              className="text-xs uppercase tracking-[0.4em] font-light text-brand-amber mb-4 block"
            >
              Get In Touch
            </motion.span>
            <motion.h2 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="text-4xl md:text-5xl font-display font-bold tracking-tighter mb-8 md:mb-12"
            >
              FIND <span className="font-serif italic font-light">US</span>
            </motion.h2>
            
            <motion.div variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }} className="space-y-8 md:space-y-10">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-brand-beige rounded-full flex items-center justify-center shrink-0 mr-6">
                  <MapPin size={24} className="text-brand-amber" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest font-bold mb-2">Location</h4>
                  <p className="text-brand-ink/60 font-light">{BRAND_ADDRESS}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-brand-beige rounded-full flex items-center justify-center shrink-0 mr-6">
                  <Phone size={24} className="text-brand-amber" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest font-bold mb-2">Phone / WhatsApp</h4>
                  <p className="text-brand-ink/60 font-light">+91 90000 00000</p>
                </div>
              </div>

              <div className="pt-10 flex space-x-6">
                <motion.a whileHover={{ y: -5 }} href="#" className="w-12 h-12 border border-brand-gray rounded-full flex items-center justify-center hover:bg-brand-ink hover:text-white transition-all">
                  <Instagram size={20} />
                </motion.a>
                <motion.a whileHover={{ y: -5 }} href="#" className="w-12 h-12 border border-brand-gray rounded-full flex items-center justify-center hover:bg-brand-ink hover:text-white transition-all">
                  <Twitter size={20} />
                </motion.a>
                <motion.a whileHover={{ y: -5 }} href="#" className="w-12 h-12 border border-brand-gray rounded-full flex items-center justify-center hover:bg-brand-ink hover:text-white transition-all">
                  <Facebook size={20} />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          <div className="bg-brand-ink p-8 md:p-16 lg:p-20 text-brand-beige flex flex-col justify-center">
            <motion.form 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } }
              }}
              className="space-y-6 md:space-y-8"
              onSubmit={(e) => e.preventDefault()}
            >
              <h3 className="text-2xl font-display font-light tracking-widest uppercase mb-8">Send a Message</h3>
              
              <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                <label className="block text-[10px] uppercase tracking-widest mb-2 opacity-50">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-brand-beige/20 py-3 focus:outline-none focus:border-brand-amber text-sm font-light transition-colors"
                  placeholder="John Doe"
                />
              </motion.div>

              <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                <label className="block text-[10px] uppercase tracking-widest mb-2 opacity-50">Contact info</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-brand-beige/20 py-3 focus:outline-none focus:border-brand-amber text-sm font-light transition-colors"
                  placeholder="Email or Phone number"
                />
              </motion.div>

              <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                <label className="block text-[10px] uppercase tracking-widest mb-2 opacity-50">Message</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-brand-beige/20 py-3 focus:outline-none focus:border-brand-amber text-sm font-light transition-colors"
                  placeholder="How can we help?"
                />
              </motion.div>

              <motion.button 
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-12 bg-brand-amber text-white px-10 py-5 text-[10px] uppercase tracking-[0.3em] font-bold shadow-2xl hover:bg-white hover:text-brand-ink transition-colors w-full"
              >
                Send Message
              </motion.button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white py-16 md:py-20 border-t border-brand-gray">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-16 mb-16 md:mb-20">
          <div className="col-span-1 sm:col-span-2">
            <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tighter mb-6 md:mb-8 text-center sm:text-left">STREE<span className="text-brand-amber">FASHION</span></h2>
            <p className="text-brand-ink/50 font-light max-w-sm leading-relaxed text-center sm:text-left mx-auto sm:mx-0 mb-8 md:mb-0">
              Premium modern style for the urban visionary. Redefining what it means to look and feel luxury.
            </p>
          </div>
          <div className="text-center sm:text-left">
            <h4 className="text-xs uppercase tracking-[0.4em] font-bold mb-6 md:mb-8">Navigation</h4>
            <ul className="space-y-3 md:space-y-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-sm text-brand-ink/60 hover:text-brand-amber transition-colors uppercase tracking-widest">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-center sm:text-left">
            <h4 className="text-xs uppercase tracking-[0.4em] font-bold mb-6 md:mb-8">Contact</h4>
            <ul className="space-y-3 md:space-y-4 text-sm text-brand-ink/60 font-light uppercase tracking-widest">
              <li>Suhela, Chhattisgarh</li>
              <li>info@streefashion.com</li>
              <li>+91 90000 00000</li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="pt-16 pb-12 border-t border-brand-gray">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-display font-bold tracking-tighter uppercase mb-2">Join the Archive</h3>
              <p className="text-sm text-brand-ink/50 font-light tracking-wide">Subscribe to receive early access to drops and exclusive content.</p>
            </div>
            <form className="relative group" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="ENTER YOUR EMAIL" 
                className="w-full bg-transparent border-b border-brand-ink/20 py-4 text-sm tracking-[0.2em] focus:outline-none focus:border-brand-amber transition-colors placeholder:text-brand-ink/20"
                required
              />
              <motion.button 
                whileHover={{ x: 5 }}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] uppercase font-bold tracking-[0.3em] flex items-center group/btn"
              >
                Subscribe <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={14} />
              </motion.button>
            </form>
          </div>
        </div>

        <div className="pt-8 md:pt-10 border-t border-brand-gray flex flex-col md:flex-row justify-between items-center text-[8px] md:text-[10px] uppercase tracking-[0.3em] font-medium text-brand-ink/40 text-center">
          <p>© 2024 STREE FASHION. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6 md:space-x-10 mt-6 md:mt-0">
            <a href="#" className="hover:text-brand-amber">Privacy Policy</a>
            <a href="#" className="hover:text-brand-amber">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Cart Sidebar ---

const CartSidebar = ({ 
  isOpen, 
  onClose, 
  cartItems, 
  onRemoveItem 
}: { 
  isOpen: boolean; 
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (index: number) => void;
}) => {
  const total = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-ink/40 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 w-full md:w-[450px] h-full bg-white z-[101] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-6 md:p-8 border-b border-brand-gray/30">
              <h2 className="text-xl font-display font-bold tracking-widest uppercase">Your Archive <span className="text-brand-amber">({cartItems.length})</span></h2>
              <button onClick={onClose} className="p-2 hover:bg-brand-beige rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                  <ShoppingBag size={48} className="mb-6 opacity-20" />
                  <p className="text-sm uppercase tracking-widest font-bold">Your cart is empty</p>
                  <p className="text-xs mt-2 font-light">Explore the collection to add items.</p>
                </div>
              ) : (
                <div className="space-y-8">
                  {cartItems.map((item, index) => (
                    <div key={`${item.product.id}-${index}`} className="flex gap-6 group">
                      <div className="w-24 h-32 bg-brand-beige rounded-xl overflow-hidden shrink-0">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="text-sm uppercase tracking-wider font-bold pr-4">{item.product.name}</h3>
                            <button onClick={() => onRemoveItem(index)} className="opacity-40 hover:opacity-100 hover:text-red-500 transition-all">
                              <X size={16} />
                            </button>
                          </div>
                          <p className="text-[10px] uppercase tracking-widest text-brand-ink/40 mt-1">Size: {item.selectedSize}</p>
                          <p className="text-[10px] uppercase tracking-widest text-brand-ink/40 mt-1">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-sm font-bold font-display tracking-widest">₹{item.product.price.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-6 md:p-8 border-t border-brand-gray/30 bg-brand-beige/30">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs uppercase tracking-widest font-bold">Subtotal</span>
                  <span className="text-xl font-display font-bold tracking-widest">₹{total.toLocaleString()}</span>
                </div>
                <button className="w-full bg-brand-ink text-white py-5 text-xs uppercase tracking-[0.3em] font-bold hover:bg-brand-amber transition-colors shadow-xl">
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'shop' | 'product'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleAddToCart = (product: Product, size: string = 'L') => {
    setCartItems(prev => [...prev, { product, quantity: 1, selectedSize: size }]);
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (index: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleNavigate = (view: 'home' | 'shop') => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product');
    window.scrollTo(0, 0);
  };

  return (
    <div className="bg-brand-beige min-h-screen">
      <Navbar 
        cartCount={cartItems.length} 
        onOpenCart={() => setIsCartOpen(true)} 
        onNavigate={handleNavigate}
      />
      
      <AnimatePresence mode="wait">
        {currentView === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <ScrollytellingHero />
            <FeaturedCollection 
              onAddToCart={(p) => handleAddToCart(p, 'L')} 
              onExploreAll={() => handleNavigate('shop')}
              onProductClick={handleProductClick}
            />
            <AboutBrand />
            <WhyChooseUs />
            <ProductGallery />
            <Testimonials />
            <Contact />
            <Footer />
          </motion.div>
        )}

        {currentView === 'shop' && (
          <motion.div
            key="shop"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ShopView 
              onProductClick={handleProductClick}
              onAddToCart={(p) => handleAddToCart(p, 'L')}
            />
            <Footer />
          </motion.div>
        )}

        {currentView === 'product' && selectedProduct && (
          <motion.div
            key="product"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ProductDetailView 
              product={selectedProduct}
              onBack={() => handleNavigate('shop')}
              onAddToCart={handleAddToCart}
            />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
      />
    </div>
  );
}
