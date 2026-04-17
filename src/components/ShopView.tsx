import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, ChevronDown, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

export const ShopView = ({ 
  onProductClick, 
  onAddToCart 
}: { 
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const categories = Array.from(new Set(PRODUCTS.map(p => p.category)));

  const filteredProducts = selectedCategory 
    ? PRODUCTS.filter(p => p.category === selectedCategory)
    : PRODUCTS;

  const Sidebar = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-sm uppercase tracking-[0.2em] font-bold mb-4">Categories</h3>
        <ul className="space-y-3">
          <li>
            <button 
              onClick={() => { setSelectedCategory(null); setIsMobileFilterOpen(false); }}
              className={`text-xs uppercase tracking-widest transition-colors ${selectedCategory === null ? 'text-brand-amber font-bold' : 'text-brand-ink/60 hover:text-brand-ink'}`}
            >
              All Drops
            </button>
          </li>
          {categories.map(category => (
            <li key={category}>
              <button 
                onClick={() => { setSelectedCategory(category); setIsMobileFilterOpen(false); }}
                className={`text-xs uppercase tracking-widest transition-colors ${selectedCategory === category ? 'text-brand-amber font-bold' : 'text-brand-ink/60 hover:text-brand-ink'}`}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
      </div>
      
      <div>
        <h3 className="text-sm uppercase tracking-[0.2em] font-bold mb-4">Sort By</h3>
        <select className="w-full bg-brand-gray/20 border border-brand-gray/50 px-4 py-3 text-xs uppercase tracking-widest outline-none focus:border-brand-amber cursor-pointer appearance-none">
          <option>Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Newest Arrivals</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-beige">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tighter uppercase">
              The <span className="text-brand-amber">Archive</span>
            </h1>
            <p className="mt-2 text-sm uppercase tracking-widest text-brand-ink/40">
              Showing {filteredProducts.length} items
            </p>
          </div>
          <button 
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            className="md:hidden flex items-center space-x-2 text-xs uppercase tracking-widest font-bold border border-brand-ink/10 px-4 py-2 hover:bg-white transition-colors"
          >
            <Filter size={16} /> <span>Filters</span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Desktop Sidebar */}
          <div className="hidden md:block w-64 shrink-0 border-r border-brand-gray/30 pr-8">
            <Sidebar />
          </div>

          {/* Product Grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProducts.map((product, idx) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={product.id}
                  className="group cursor-pointer"
                >
                  <div className="relative overflow-hidden aspect-[3/4] bg-white mb-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onClick={() => onProductClick(product)}
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Quick Add overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <button 
                        onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                        className="w-full bg-white/90 backdrop-blur-md text-brand-ink py-4 flex items-center justify-center space-x-2 text-[10px] uppercase tracking-[0.2em] font-bold shadow-lg hover:bg-brand-amber hover:text-white transition-colors"
                      >
                        <ShoppingBag size={14} /> <span>Quick Add</span>
                      </button>
                    </div>

                    {product.tag && (
                      <div className="absolute top-4 left-4 z-20">
                        <span className="bg-brand-ink text-white px-3 py-1.5 text-[9px] uppercase tracking-widest font-bold rounded-sm shadow-md">
                          {product.tag}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="px-2" onClick={() => onProductClick(product)}>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-sm uppercase tracking-[0.1em] font-bold group-hover:text-brand-amber transition-colors line-clamp-1 pr-4">{product.name}</h3>
                      <p className="text-sm font-bold font-display tracking-widest shrink-0">₹{product.price.toLocaleString()}</p>
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-brand-ink/40">{product.category}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {filteredProducts.length === 0 && (
              <div className="col-span-full py-20 text-center opacity-50">
                <p className="text-sm uppercase tracking-widest font-bold">No products found in this category.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-[200] p-6 flex flex-col md:hidden"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-display font-bold tracking-widest uppercase">Filters</h2>
              <button onClick={() => setIsMobileFilterOpen(false)} className="p-2">
                <X size={24} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <Sidebar />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
