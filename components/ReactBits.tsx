
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * SplitText: High-precision staggered text animation.
 * Optimized to handle parent gradients correctly.
 */
export const SplitText: React.FC<{ text: string, className?: string, delay?: number }> = ({ text, className = "", delay = 0 }) => {
  const words = text.split(" ");
  
  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={`inline-flex flex-wrap justify-center items-center gap-x-[0.25em] ${className}`}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={{
            hidden: { opacity: 0, y: 40, filter: "blur(12px)" },
            visible: { 
              opacity: 1, 
              y: 0, 
              filter: "blur(0px)",
              transition: { 
                type: "spring", 
                damping: 20, 
                stiffness: 80,
                delay: delay + (index * 0.08) 
              }
            }
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

/**
 * ShimmerBadge: A premium, animated badge with a delicate border effect.
 */
export const ShimmerBadge: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className = "" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`relative group ${className}`}
    >
      <div className="absolute -inset-[1px] bg-gradient-to-r from-indigo-500/40 via-pink-400/40 to-indigo-500/40 rounded-full blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-1000"></div>
      <div className="relative px-6 py-2 rounded-full bg-white/80 backdrop-blur-2xl border border-white/90 flex items-center gap-2.5 shadow-sm">
        <span className="w-2 h-2 rounded-full bg-gradient-to-tr from-indigo-600 to-pink-500 animate-pulse"></span>
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-800">
          {children}
        </span>
      </div>
    </motion.div>
  );
};

/**
 * ElegantButton: Balanced proportions for a high-end look.
 */
export const ElegantButton: React.FC<{ children: React.ReactNode, variant?: 'primary' | 'secondary', className?: string }> = ({ children, variant = 'primary', className = "" }) => {
  const isPrimary = variant === 'primary';
  
  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -3 }}
      whileTap={{ scale: 0.97 }}
      className={`relative px-12 py-5 rounded-2xl font-bold text-[11px] uppercase tracking-[0.3em] transition-all duration-500 overflow-hidden group shadow-xl ${
        isPrimary ? 'bg-slate-900 text-white shadow-slate-900/10' : 'bg-white/60 backdrop-blur-md border border-white/80 text-slate-900 shadow-slate-200/50'
      } ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <motion.div 
        className={`absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
          isPrimary ? 'bg-gradient-to-r from-indigo-600 to-indigo-900' : 'bg-white/100'
        }`}
      />
    </motion.button>
  );
};

/**
 * Hyperspeed: A high-performance 3D starfield background.
 */
export const Hyperspeed: React.FC<{ className?: string }> = ({ className = "" }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    interface Star {
      x: number;
      y: number;
      z: number;
      o: number;
      s: number;
    }
    const stars: Star[] = [];
    const starCount = 400;

    const createStar = () => ({
      x: (Math.random() - 0.5) * w * 2,
      y: (Math.random() - 0.5) * h * 2,
      z: Math.random() * w,
      o: Math.random() * 0.5 + 0.1,
      s: Math.random() * 2 + 1,
    });

    for (let i = 0; i < starCount; i++) stars.push(createStar());

    const animate = () => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)'; // Trail effect
      ctx.fillRect(0, 0, w, h);
      
      const centerX = w / 2;
      const centerY = h / 2;

      stars.forEach((star) => {
        star.z -= 4; // Speed
        if (star.z <= 0) {
          Object.assign(star, createStar());
        }

        const x = centerX + star.x / (star.z / w);
        const y = centerY + star.y / (star.z / w);
        const size = star.s * (1 - star.z / w);
        const opacity = star.o * (1 - star.z / w);

        ctx.beginPath();
        ctx.fillStyle = `rgba(99, 102, 241, ${opacity})`;
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      w = (canvas.width = window.innerWidth);
      h = (canvas.height = window.innerHeight);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <canvas ref={canvasRef} className={`absolute inset-0 z-0 pointer-events-none mix-blend-multiply ${className}`} />;
};

export const SpotlightCard: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className = "" }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative rounded-[2.5rem] border border-white/60 bg-white/40 backdrop-blur-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition duration-500"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(99, 102, 241, 0.12), transparent 40%)`,
        }}
      />
      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </div>
  );
};

export const InfiniteMarquee: React.FC<{ items: string[], speed?: number }> = ({ items, speed = 40 }) => {
  return (
    <div className="relative flex overflow-x-hidden border-y border-slate-100/30 bg-white/20 py-12 backdrop-blur-sm">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap"
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="mx-16 text-[11px] font-black uppercase tracking-[0.6em] text-slate-300 hover:text-indigo-500 transition-colors cursor-default">
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

/**
 * AnimatedBlobs: Decorative background elements that float and move.
 */
export const AnimatedBlobs = () => {
  return (
    <div className="absolute inset-0 z-[-1] overflow-hidden pointer-events-none opacity-40">
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -150, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-200/30 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, 150, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-200/30 rounded-full blur-[150px]"
      />
    </div>
  );
};
