'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, MotionValue } from 'motion/react';

const TOTAL_FRAMES = 192;
const FRAME_DIRECTORY = '/photos/';

export const ScrollytellingHero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  // Scroll tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth out the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Map scroll (0-1) to frame index (0-191)
  const frameIndex = useTransform(smoothProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  // Preload images - FAST MODE
  useEffect(() => {
    const preloadImages = async () => {
      // Create a sequence array to track loading
      const sequence = Array.from({ length: TOTAL_FRAMES }, (_, i) => i + 1);
      const newImages: HTMLImageElement[] = [];
      
      for (const i of sequence) {
        const img = new Image();
        img.src = `${FRAME_DIRECTORY}${String(i).padStart(5, '0')}.png`;
        
        // As soon as the first frame is downloaded, we mark the hero as loaded to unblock the page
        if (i === 1) {
          img.onload = () => setIsLoaded(true);
          img.onerror = () => setIsLoaded(true); // Don't hang if missing
        }
        
        newImages.push(img);
      }
      
      // Set the images array immediately so drawFrame has a reference to all objects
      setImages(newImages);
    };

    preloadImages();
  }, []);

  // Drawing logic
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // High Quality Smoothing
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    let targetIndex = Math.floor(index);
    let img = images[targetIndex];
    if (!img) return;

    // Fallback logic: if the target frame hasn't finished downloading (e.g., fast scrolling),
    // we find the closest previous frame that IS loaded to prevent flashing/blanking.
    if (!img.complete || img.naturalWidth === 0) {
      for (let i = targetIndex - 1; i >= 0; i--) {
        if (images[i] && images[i].complete && images[i].naturalWidth > 0) {
          img = images[i];
          break;
        }
      }
    }

    // If we couldn't find ANY loaded frame (should be impossible since frame 1 is guaranteed)
    if (!img.complete || img.naturalWidth === 0) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Contain fit
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.width;
    const imgHeight = img.height;
    
    const ratio = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
    const newWidth = imgWidth * ratio;
    const newHeight = imgHeight * ratio;
    
    // Center horizontally perfectly
    const x = (canvasWidth - newWidth) / 2;
    
    // Instead of perfect vertical centering which cuts off the top on wide screens, 
    // we align it closer to the top (e.g., 20% from the top) so the garments are visible.
    const y = (canvasHeight - newHeight) * 0.15; 

    ctx.drawImage(img, x, y, newWidth, newHeight);
  }, [images]);

  // Handle Resize
  const setCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Set display size based on parent or window
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    
    // Initial draw
    drawFrame(frameIndex.get());
  }, [drawFrame, frameIndex]);

  // Update canvas on scroll
  useMotionValueEvent(frameIndex, "change", (latest) => {
    requestAnimationFrame(() => drawFrame(latest));
  });

  useEffect(() => {
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);
    return () => window.removeEventListener('resize', setCanvasSize);
  }, [isLoaded, images, setCanvasSize]);

  return (
    <div ref={containerRef} className="relative h-[600vh] bg-[#f5f5f0]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Decorative Text (Ported from original Hero) */}
        <motion.div 
          className="absolute top-1/2 left-0 -translate-y-1/2 text-[30vw] font-display font-black text-brand-gray/20 whitespace-nowrap leading-none select-none pointer-events-none z-0"
        >
          STREET WEAR
        </motion.div>

        <canvas 
          ref={canvasRef}
          className="w-full h-full object-cover pointer-events-none z-10"
          style={{ width: '100vw', height: '100vh' }}
        />

        {/* Story Text Overlays */}
        {isLoaded && <Overlays progress={smoothProgress} />}

        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity: useTransform(smoothProgress, [0, 0.05], [0.4, 0]) }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-20"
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
    </div>
  );
};

const Overlays = ({ progress }: { progress: MotionValue<number> }) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-20 container mx-auto px-12 py-20">
      {/* 0% - Centered */}
      <OverlayBlock 
        progress={progress} 
        range={[0, 0.1]} 
        alignment="center"
        title="STREE FASHION"
        subtitle="Exclusive Autumn Edition"
      />

      {/* 25% - Left */}
      <OverlayBlock 
        progress={progress} 
        range={[0.2, 0.35]} 
        alignment="left"
        title="LUXURY REACH"
        subtitle="Masterfully crafted Eco-Linen v2."
      />

      {/* 60% - Right */}
      <OverlayBlock 
        progress={progress} 
        range={[0.55, 0.7]} 
        alignment="right"
        title="URBAN SYNERGY"
        subtitle="Where street culture meets high-end tailoring."
      />

      {/* 90% - Center Footer */}
      <OverlayBlock 
        progress={progress} 
        range={[0.85, 1]} 
        alignment="center"
        title="STREE ARCHIVE 2024"
        subtitle="Available and ready for discovery."
      />
    </div>
  );
};

interface OverlayProps {
  progress: MotionValue<number>;
  range: [number, number];
  alignment: 'left' | 'right' | 'center';
  title: string;
  subtitle: string;
}

const OverlayBlock = ({ progress, range, alignment, title, subtitle }: OverlayProps) => {
  const opacity = useTransform(progress, [range[0], range[0] + 0.05, range[1] - 0.05, range[1]], [0, 1, 1, 0]);
  const y = useTransform(progress, [range[0], range[1]], [20, -20]);

  const alignmentClasses = {
    left: "items-start justify-center text-left",
    right: "items-end justify-center text-right",
    center: "items-center justify-center pt-[70vh] text-center"
  };

  return (
    <motion.div 
      style={{ opacity, y }}
      className={`absolute inset-0 flex flex-col p-12 md:p-32 ${alignmentClasses[alignment]}`}
    >
      <h2 className="text-4xl md:text-8xl font-display font-bold tracking-tighter text-brand-ink mb-6">
        {title}
      </h2>
      <p className="text-xl md:text-2xl font-sans font-light text-brand-ink/60 tracking-tight max-w-xl">
        {subtitle}
      </p>
    </motion.div>
  );
};
