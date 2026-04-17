'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, MotionValue } from 'motion/react';

const TOTAL_FRAMES = 192;
const FRAME_DIRECTORY = '/photos/';

export const ScrollytellingHero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>(new Array(TOTAL_FRAMES).fill(null));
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

  // Preload images - SEQUENTIAL & PRIORITIZED
  useEffect(() => {
    let active = true;
    let fallbackRendered = false;

    const loadImage = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        if (imagesRef.current[index]) {
          resolve();
          return;
        }
        const img = new Image();
        img.src = `${FRAME_DIRECTORY}${String(index + 1).padStart(5, '0')}.png`;
        img.onload = () => {
          if (active) {
            imagesRef.current[index] = img;
            if (!fallbackRendered && index === 0) {
              setIsLoaded(true);
              fallbackRendered = true;
              requestAnimationFrame(() => drawFrame(frameIndex.get()));
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
      });
    };

    const runPreloader = async () => {
      // 1. Load First Frame IMMEDIATELY to unblock UI
      await loadImage(0);
      if (!active) return;
      setIsLoaded(true);

      // 2. Load next few frames quickly to ensure initial scroll is smooth
      for (let i = 1; i <= 5; i++) {
        await loadImage(i);
      }

      // 3. Sequentially load the rest in the background very slowly to prevent mobile overheating
      for (let i = 6; i < TOTAL_FRAMES; i++) {
        if (!active) break;
        await loadImage(i);
        // 50ms delay creates a much safer 20 frames/sec background load rate, invisible to user but safe for mobile
        await new Promise(r => setTimeout(r, 50)); 
      }
    };

    runPreloader();

    return () => { active = false; };
  }, [frameIndex]);

  // Drawing logic
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fast rendering for mobile
    ctx.imageSmoothingEnabled = true;

    let targetIndex = Math.floor(index);
    let img = imagesRef.current[targetIndex];

    // Priority Loading: If the user scrolls here but it's not loaded, 
    // trigger a background network fetch for this specific image right away, AND SAVE IT.
    if (!img) {
      img = new Image();
      img.src = `${FRAME_DIRECTORY}${String(targetIndex + 1).padStart(5, '0')}.png`;
      imagesRef.current[targetIndex] = img;
      
      // When this priority image finishes loading, force a redraw so it snaps into place
      img.onload = () => {
        requestAnimationFrame(() => drawFrame(frameIndex.get()));
      };
    }

    // Fallback logic: find closest previous frame that IS loaded
    if (!img.complete || img.naturalWidth === 0) {
      let found = false;
      for (let i = targetIndex - 1; i >= 0; i--) {
        if (imagesRef.current[i] && imagesRef.current[i].complete && imagesRef.current[i].naturalWidth > 0) {
          img = imagesRef.current[i];
          found = true;
          break;
        }
      }
      if (!found) {
        for (let i = targetIndex + 1; i < TOTAL_FRAMES; i++) {
          if (imagesRef.current[i] && imagesRef.current[i].complete && imagesRef.current[i].naturalWidth > 0) {
            img = imagesRef.current[i];
            break;
          }
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Contain fit
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.width;
    const imgHeight = img.height;
    
    // Instead of using raw max ratio, calculate exact center bounds for better performance
    const ratio = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
    const newWidth = imgWidth * ratio;
    const newHeight = imgHeight * ratio;
    
    // Position garments optimally
    const x = (canvasWidth - newWidth) / 2;
    const y = (canvasHeight - newHeight) * 0.15; 

    ctx.drawImage(img, x, y, newWidth, newHeight);
  }, []);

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
  }, [setCanvasSize]);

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
