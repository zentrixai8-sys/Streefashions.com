/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Testimonial, Feature, NavItem } from './types.ts';

export const BRAND_NAME = "Stree Fashion";
export const DIRECTOR_NAME = "Sanjay Verma";
export const BRAND_ADDRESS = "Near Petrol Pump, Suhela";
export const BRAND_WHATSAPP = "+919000000000"; // Placeholder

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Collection", href: "#collection" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Oversized 'Street' Hoodie",
    price: 3499,
    category: "Hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800",
    tag: "Best Seller"
  },
  {
    id: "p2",
    name: "Minimalist Linen Jacket",
    price: 5999,
    category: "Outwear",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800",
    tag: "New Arrival"
  },
  {
    id: "p3",
    name: "Graphic Cotton T-Shirt",
    price: 1299,
    category: "T-Shirts",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "p4",
    name: "Tech-Chic Joggers",
    price: 2499,
    category: "Pants",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "p5",
    name: "Signature Amber Bomber",
    price: 7999,
    category: "Outwear",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800",
    tag: "Limited Edition"
  },
  {
    id: "p6",
    name: "Classic Beige Chinos",
    price: 1999,
    category: "Pants",
    image: "https://images.unsplash.com/photo-1473966968600-fa804b869620?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "p7",
    name: "Vintage Denim Jacket",
    price: 4999,
    category: "Denim",
    image: "https://images.unsplash.com/photo-1576905333552-3253b20755bd?auto=format&fit=crop&q=80&w=800",
    tag: "Vintage"
  },
  {
    id: "p8",
    name: "Urban Explorer Sneakers",
    price: 8999,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    tag: "Pro-Series"
  },
  {
    id: "p9",
    name: "Midnight Aviators",
    price: 2999,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "p10",
    name: "Core Essential Beanie",
    price: 999,
    category: "Headwear",
    image: "https://images.unsplash.com/photo-1576871337622-983ef3c41037?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "p11",
    name: "Amber Chronograph",
    price: 15999,
    category: "Watches",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800",
    tag: "Luxury"
  },
  {
    id: "p12",
    name: "Arctic Puffer Vest",
    price: 6499,
    category: "Seasonal",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800"
  }
];

export const FEATURES: Feature[] = [
  {
    id: "f1",
    title: "Premium Quality",
    description: "Crafted from high-grade fabrics for durability and comfort.",
    icon: "award"
  },
  {
    id: "f2",
    title: "Trendy Designs",
    description: "Always ahead of the curve with modern luxury streetwear.",
    icon: "trending-up"
  },
  {
    id: "f3",
    title: "Affordable Luxury",
    description: "High-end aesthetics made accessible to everyone.",
    icon: "dollar-sign"
  },
  {
    id: "f4",
    title: "Fast Service",
    description: "Quick turnaround and reliable delivery nationwide.",
    icon: "truck"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Rahul Sharma",
    role: "Fashion Blogger",
    content: "The quality of Stree Fashion's hoodies is unmatched. The fit is perfect and the fabric feels premium.",
    avatar: "https://picsum.photos/seed/rahul/100/100"
  },
  {
    id: "t2",
    name: "Ananya Kapoor",
    role: "Stylist",
    content: "Minimalist yet bold. Stree Fashion has become my go-to for client styling. Truly redefining modern style.",
    avatar: "https://picsum.photos/seed/ananya/100/100"
  },
  {
    id: "t3",
    name: "Vikram Gupta",
    role: "Regular Customer",
    content: "Affordable luxury at its best. I love the amber accents they use in their signature pieces.",
    avatar: "https://picsum.photos/seed/vikram/100/100"
  }
];
