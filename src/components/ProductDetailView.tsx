import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, Truck, RotateCcw, ShieldCheck } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../constants';

export const ProductDetailView = ({ 
  product, 
  onBack, 
  onAddToCart 
}: { 
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, size: string) => void;
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const SIZES = ['S', 'M', 'L', 'XL'];

  const similarProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="pt-24 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Breadcrumb / Back */}
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-brand-ink/40 hover:text-brand-ink transition-colors mb-8 md:mb-12"
        >
          <ArrowLeft size={14} /> <span>Back to Shop</span>
        </button>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-24">
          {/* Image Gallery */}
          <div className="w-full lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="aspect-[3/4] bg-brand-gray/20 rounded-[2rem] overflow-hidden sticky top-32"
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          {/* Product Info */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="mb-4 flex items-center space-x-4">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-amber">{product.category}</span>
                {product.tag && (
                  <span className="bg-brand-ink text-white px-2 py-1 text-[8px] uppercase tracking-widest font-bold">
                    {product.tag}
                  </span>
                )}
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tighter uppercase leading-none mb-6">
                {product.name}
              </h1>
              
              <div className="text-2xl font-display font-light tracking-widest mb-10">
                ₹{product.price.toLocaleString()}
              </div>

              <div className="prose prose-sm text-brand-ink/60 mb-12">
                <p>
                  Experience the pinnacle of streetwear luxury with the {product.name}. Carefully crafted 
                  from premium materials to ensure both lasting durability and effortless style. 
                  This piece represents the core aesthetic of Stree Fashion—minimalist, bold, and unapologetic.
                </p>
              </div>

              {/* Size Selector */}
              <div className="mb-12">
                <div className="flex justify-between items-end mb-4">
                  <span className="text-xs uppercase tracking-widest font-bold">Select Size</span>
                  <button className="text-[10px] uppercase tracking-widest text-brand-ink/40 underline hover:text-brand-ink">Size Guide</button>
                </div>
                <div className="flex space-x-4">
                  {SIZES.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-14 h-14 flex items-center justify-center border transition-all text-xs font-bold ${
                        selectedSize === size 
                          ? 'border-brand-ink bg-brand-ink text-white' 
                          : 'border-brand-gray/50 bg-transparent text-brand-ink hover:border-brand-ink'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart */}
              <button 
                onClick={() => onAddToCart(product, selectedSize)}
                className="w-full bg-brand-amber text-white py-6 flex items-center justify-center space-x-3 text-xs uppercase tracking-[0.3em] font-bold shadow-2xl shadow-brand-amber/20 hover:bg-brand-ink transition-colors group mb-12"
              >
                <ShoppingBag size={18} className="group-hover:animate-bounce" /> 
                <span>Add to Bag</span>
              </button>

              {/* Value Props */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-brand-gray/30 pt-8 mt-12 pb-8">
                <div className="flex flex-col items-center text-center">
                  <Truck size={24} className="mb-3 text-brand-ink/40" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Free Shipping</span>
                  <span className="text-[10px] text-brand-ink/40 mt-1">On orders over ₹5000</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <RotateCcw size={24} className="mb-3 text-brand-ink/40" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Easy Returns</span>
                  <span className="text-[10px] text-brand-ink/40 mt-1">14-day return policy</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <ShieldCheck size={24} className="mb-3 text-brand-ink/40" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Secure Checkout</span>
                  <span className="text-[10px] text-brand-ink/40 mt-1">100% encrypted</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <div className="border-t border-brand-gray/30 pt-16">
            <h3 className="text-xl font-display font-bold tracking-widest uppercase mb-10">Complete The Look</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {similarProducts.map(p => (
                <div key={p.id} className="group cursor-pointer">
                  <div className="aspect-[3/4] bg-brand-gray/20 rounded-xl overflow-hidden mb-4">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                  </div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold leading-tight mb-1">{p.name}</h4>
                  <p className="text-xs font-display font-light tracking-widest">₹{p.price.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
