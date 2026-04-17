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

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-beige/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-bold tracking-tighter text-brand-ink"
        >
          STREE<span className="text-brand-amber">FASHION</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12">
          {NAV_ITEMS.map((item) => (
            <motion.a 
              key={item.label} 
              href={item.href}
              whileHover={{ scale: 1.05 }}
              className="text-xs uppercase tracking-widest font-medium hover:text-brand-amber transition-colors"
            >
              {item.label}
            </motion.a>
          ))}
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 relative"
          >
            <ShoppingBag size={20} />
            <span className="absolute -top-1 -right-1 bg-brand-amber text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <ShoppingBag size={20} />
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
              {NAV_ITEMS.map((item) => (
                <a 
                  key={item.label} 
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-display uppercase tracking-wider"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const clothesY = useTransform(scrollYProgress, [0, 0.5], [0, -150]);
  const clothesScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.4]);
  const clothesRotate = useTransform(scrollYProgress, [0, 0.5], [0, 10]);
  const textX = useTransform(scrollYProgress, [0, 0.5], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0.4, 0.6], [1, 0]);

  return (
    <section id="home" ref={containerRef} className="relative h-[200vh] bg-brand-beige overflow-visible">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* Background Decorative Text */}
        <motion.div 
          style={{ x: textX }}
          className="absolute top-1/2 left-0 -translate-y-1/2 text-[30vw] font-display font-black text-brand-gray/20 whitespace-nowrap leading-none select-none pointer-events-none"
        >
          STREET WEAR
        </motion.div>

        {/* Background Gradients */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-amber/10 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-gray/30 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-6 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
            style={{ opacity }}
          >
            <div className="overflow-hidden">
              <motion.span 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 0.6 }}
                transition={{ delay: 0.5 }}
                className="text-xs uppercase tracking-[0.4em] font-light mb-6 block"
              >
                Exclusive Autumn Edition
              </motion.span>
            </div>
            
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold leading-[0.85] tracking-tighter mb-10 overflow-hidden">
              <TextReveal>REDEFINING</TextReveal>
              <TextReveal><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-amber to-brand-ink">MODERN STYLE</span></TextReveal>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-xl text-brand-ink/70 max-w-md mb-12 font-light leading-relaxed"
            >
              Experience the intersection of high-end luxury and urban streetwear. Crafted for those who define the future of fashion.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex flex-wrap gap-8"
            >
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand-ink text-brand-beige px-12 py-6 text-sm uppercase tracking-[0.2em] font-bold flex items-center group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Shop Now <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform duration-500" size={18} />
                </span>
                <motion.div 
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-0 bg-brand-amber"
                />
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-brand-ink/20 px-12 py-6 text-sm uppercase tracking-[0.2em] font-bold hover:bg-brand-ink hover:text-brand-beige transition-colors duration-500"
              >
                Explore Collection
              </motion.button>
            </motion.div>
          </motion.div>

          <div className="relative h-[50vh] lg:h-[70vh] flex items-center justify-center">
            {/* Animated Clothing Layers */}
            <motion.div 
              style={{ y: clothesY, scale: clothesScale, rotate: clothesRotate, opacity }}
              className="relative w-full max-w-sm lg:max-w-lg aspect-[3/4] perspective-1000"
            >
              {/* Animated Floating Shapes */}
              <motion.div 
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-20 -left-20 w-64 h-64 border border-brand-amber/20 rounded-full"
              />

              <motion.div 
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 bg-brand-amber/5 rounded-[4rem] blur-3xl"
              />
              
              {/* Main Clothing Image with Reveal */}
              <motion.div
                initial={{ clipPath: 'inset(100% 0 0 0)' }}
                animate={{ clipPath: 'inset(0% 0 0 0)' }}
                transition={{ duration: 1.5, delay: 0.8, ease: [0.76, 0, 0.24, 1] }}
                className="w-full h-full relative z-10"
              >
                <img 
                  src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800"
                  alt="Premium Jacket"
                  className="w-full h-full object-cover rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)]"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Technical Labels */}
              <motion.div 
                animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-12 bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/20 z-20 shadow-xl"
              >
                <div className="text-[10px] uppercase tracking-[0.3em] opacity-40 mb-1">Architecture</div>
                <div className="text-sm font-bold tracking-widest">ECO-LINEN v2</div>
              </motion.div>

              <motion.div 
                animate={{ x: [0, -10, 0], y: [0, 10, 0] }}
                transition={{ duration: 4, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-12 bg-brand-ink text-white p-6 rounded-3xl z-20 shadow-2xl"
              >
                <div className="text-[10px] uppercase tracking-[0.3em] opacity-40 mb-1">Availability</div>
                <div className="text-sm font-bold tracking-widest">LIMITED DROP</div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [0.4, 0]) }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <div className="w-[1px] h-20 bg-brand-ink/20 relative overflow-hidden">
            <motion.div 
              animate={{ y: [0, 80] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-x-0 top-0 h-10 bg-brand-amber"
            />
          </div>
          <span className="text-[10px] uppercase tracking-[0.5em] mt-4">Scroll to discover</span>
        </motion.div>
      </div>
    </section>
  );
};

const FeaturedCollection = () => {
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
          <motion.a 
            href="#"
            whileHover={{ x: 10 }}
            className="text-xs uppercase tracking-[0.3em] font-bold flex items-center mt-8 md:mt-0 group"
          >
            Explore All Drops <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform duration-300" size={16} />
          </motion.a>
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
              <div className="relative overflow-hidden aspect-[3/4] bg-brand-gray mb-8 rounded-[2rem] shadow-sm hover:shadow-2xl transition-shadow duration-500">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-ink/60 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex flex-col items-center justify-center p-10 text-center">
                  <p className="text-white/60 text-[10px] uppercase tracking-[0.4em] mb-4">Click to view</p>
                  <h4 className="text-white text-xl font-display font-bold uppercase tracking-widest mb-8">{product.name}</h4>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-brand-ink px-8 py-4 text-[10px] uppercase tracking-[0.2em] font-bold"
                  >
                    Select Size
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
              <div className="flex justify-between items-end px-2">
                <div>
                  <h3 className="text-sm uppercase tracking-[0.2em] font-bold mb-2 group-hover:text-brand-amber transition-colors duration-300">{product.name}</h3>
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
  return (
    <section id="about" className="py-24 md:py-40 bg-brand-beige border-y border-brand-gray overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
        <div className="relative perspective-1000">
          <motion.div 
            initial={{ rotateY: -20, opacity: 0, scale: 0.9 }}
            whileInView={{ rotateY: 0, opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
            className="rounded-[3rem] md:rounded-[5rem] overflow-hidden aspect-[4/5] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)]"
          >
            <motion.img 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 1 }}
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800" 
              alt="Brand Story" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          <motion.div 
            initial={{ scale: 0, rotate: -45 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", damping: 15, delay: 0.5 }}
            className="absolute -bottom-8 -right-8 md:-bottom-16 md:-right-16 bg-brand-amber text-white w-32 h-32 md:w-48 md:h-48 rounded-full flex flex-col items-center justify-center shadow-2xl"
          >
             <span className="text-[8px] md:text-xs uppercase tracking-[0.4em] opacity-60 mb-1">Legacy</span>
             <span className="text-xl md:text-3xl font-display font-bold">EST. 2023</span>
          </motion.div>

          <div className="absolute top-1/2 -left-20 -translate-y-1/2 hidden xl:block">
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="text-[10vw] font-display font-outline text-transparent opacity-10 tracking-tighter"
              style={{ WebkitTextStroke: '1px var(--color-brand-ink)' }}
            >
              CRAFT
            </motion.div>
          </div>
        </div>
        
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <motion.span 
              className="text-xs uppercase tracking-[0.6em] font-light text-brand-amber mb-8 block"
            >
              The Visionary
            </motion.span>
            <h2 className="text-4xl md:text-7xl font-display font-bold tracking-tighter mb-8 md:mb-10 leading-[0.9]">
              <TextReveal>PIONEERED BY</TextReveal>
              <TextReveal><span className="text-brand-amber">{DIRECTOR_NAME.toUpperCase()}</span></TextReveal>
              <TextReveal>IN SUHELA.</TextReveal>
            </h2>
            <p className="text-lg md:text-xl text-brand-ink/70 font-light leading-relaxed mb-6 md:mb-8 max-w-xl">
              Stree Fashion was born from a vision to bridge the gap between high-end global fashion and the vibrant urban spirit of our local community. We believe that style is a language, and everyone deserves to speak it with confidence and luxury.
            </p>
            <p className="text-base md:text-lg text-brand-ink/50 font-light leading-relaxed mb-10 md:mb-12 max-w-lg">
              Every curated piece is a testament to our commitment to craftsmanship, durability, and the evolving edge of modern high-street aesthetics.
            </p>
            
            <div className="grid grid-cols-2 gap-8 md:gap-16 border-t border-brand-gray pt-10 md:pt-12">
              <motion.div whileHover={{ y: -5 }}>
                <div className="text-3xl md:text-5xl font-display font-bold mb-2 md:mb-3 tracking-tighter">10K+</div>
                <div className="text-[8px] md:text-[10px] uppercase tracking-[0.4em] opacity-40">Client Base</div>
              </motion.div>
              <motion.div whileHover={{ y: -5 }}>
                <div className="text-3xl md:text-5xl font-display font-bold mb-2 md:mb-3 tracking-tighter">500+</div>
                <div className="text-[8px] md:text-[10px] uppercase tracking-[0.4em] opacity-40">Unique IDs</div>
              </motion.div>
            </div>
          </motion.div>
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
          <div className="p-8 md:p-16 lg:p-20 flex flex-col justify-center">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs uppercase tracking-[0.4em] font-light text-brand-amber mb-4 block"
            >
              Get In Touch
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tighter mb-8 md:mb-12">FIND <span className="font-serif italic font-light">US</span></h2>
            
            <div className="space-y-8 md:space-y-10">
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
            </div>
          </div>

          <div className="h-full relative min-h-[300px] lg:min-h-[400px]">
            {/* Mock Map Background */}
            <div className="absolute inset-0 bg-brand-gray overflow-hidden">
               <img 
                 src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800" 
                 alt="Map" 
                 className="w-full h-full object-cover opacity-30 grayscale"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-brand-ink text-white p-6 rounded-3xl shadow-2xl relative">
                     <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-brand-ink rotate-45" />
                     <div className="text-xs uppercase tracking-widest font-bold">STREE FASHION HO</div>
                     <div className="text-[10px] opacity-60">Suhela, Near Petrol Pump</div>
                  </div>
               </div>
            </div>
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

// --- Main App ---

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="bg-brand-beige">
      <AnimatePresence>
        {isLoading && <Preloader onFinish={() => setIsLoading(false)} />}
      </AnimatePresence>
      
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Navbar />
          <Hero />
          <FeaturedCollection />
          <AboutBrand />
          <WhyChooseUs />
          <ProductGallery />
          <Testimonials />
          <Contact />
          <Footer />
        </motion.div>
      )}
    </div>
  );
}
