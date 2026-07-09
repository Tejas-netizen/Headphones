"use client";

import { motion, useTransform, MotionValue } from "framer-motion";

interface StoryOverlaysProps {
  scrollYProgress: MotionValue<number>;
}

export default function StoryOverlays({ scrollYProgress }: StoryOverlaysProps) {

  // Hero Section (0 - 15%)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  // Engineering Reveal (15% - 40%)
  const engOpacity = useTransform(scrollYProgress, [0.1, 0.15, 0.35, 0.4], [0, 1, 1, 0]);
  const engY = useTransform(scrollYProgress, [0.1, 0.15], [50, 0]);

  // Noise Cancelling & Microphones (40% - 65%)
  const ncOpacity = useTransform(scrollYProgress, [0.35, 0.4, 0.6, 0.65], [0, 1, 1, 0]);
  const ncY = useTransform(scrollYProgress, [0.35, 0.4], [50, 0]);

  // Sound & Upscaling (65% - 85%)
  const soundOpacity = useTransform(scrollYProgress, [0.6, 0.65, 0.8, 0.85], [0, 1, 1, 0]);
  const soundY = useTransform(scrollYProgress, [0.6, 0.65], [50, 0]);

  // Reassembly & CTA (85% - 100%)
  const ctaOpacity = useTransform(scrollYProgress, [0.8, 0.85, 1], [0, 1, 1]);
  const ctaY = useTransform(scrollYProgress, [0.8, 0.85], [50, 0]);

  return (
    <div className="absolute top-0 left-0 w-full h-full z-10 pointer-events-none">
      
      {/* 1. Hero */}
      <motion.div 
        style={{ opacity: heroOpacity, y: heroY }}
        className="sticky top-0 h-screen w-full flex flex-col items-center justify-center pt-32 px-6"
      >
        <div className="absolute inset-0 bg-radial from-[#050815] to-transparent opacity-40 -z-10" />
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white/90 drop-shadow-lg text-center bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent pb-2">
          Sony WH-1000XM6
        </h1>
        <p className="text-2xl md:text-3xl text-white/80 font-medium mt-4 tracking-tight drop-shadow">
          Silence, perfected.
        </p>
        <p className="mt-6 text-white/60 max-w-lg text-center text-sm md:text-base drop-shadow-md">
          Flagship wireless noise cancelling, re-engineered for a world that never stops.
        </p>
      </motion.div>

      {/* 2. Engineering Reveal */}
      <motion.div 
        style={{ opacity: engOpacity, y: engY }}
        className="sticky top-0 h-screen w-full flex flex-col items-start justify-center px-8 md:px-24 xl:px-48"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white/90 mb-6 drop-shadow-lg max-w-md">
          Precision-engineered for silence.
        </h2>
        <div className="space-y-4 max-w-sm">
          <p className="text-white/60 text-lg md:text-xl drop-shadow">
            Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.
          </p>
          <p className="text-white/60 text-lg md:text-xl drop-shadow">
            Every component is tuned for balance, power, and comfort—hour after hour.
          </p>
        </div>
      </motion.div>

      {/* 3. Noise Cancelling */}
      <motion.div 
        style={{ opacity: ncOpacity, y: ncY }}
        className="sticky top-0 h-screen w-full flex flex-col items-end justify-center px-8 md:px-24 xl:px-48 text-right"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white/90 mb-8 drop-shadow-lg max-w-lg">
          Adaptive noise cancelling, redefined.
        </h2>
        <ul className="space-y-6 max-w-md ml-auto">
          <li className="text-white/60 text-lg md:text-xl drop-shadow border-r-2 border-[var(--color-sony-cyan)] pr-4">
            Multi-microphone array listens in every direction.
          </li>
          <li className="text-white/60 text-lg md:text-xl drop-shadow border-r-2 border-[var(--color-sony-blue)] pr-4">
            Real-time noise analysis adjusts to your environment.
          </li>
          <li className="text-white/60 text-lg md:text-xl drop-shadow border-r-2 border-white/20 pr-4">
            Your music stays pure—planes, trains, and crowds fade away.
          </li>
        </ul>
      </motion.div>

      {/* 4. Sound & Upscaling */}
      <motion.div 
        style={{ opacity: soundOpacity, y: soundY }}
        className="sticky top-0 h-screen w-full flex flex-col items-start justify-center px-8 md:px-24 xl:px-48"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white/90 mb-6 drop-shadow-lg max-w-md">
          Immersive, lifelike sound.
        </h2>
        <div className="space-y-4 max-w-sm">
          <p className="text-white/60 text-lg md:text-xl drop-shadow">
            High-performance drivers unlock detail, depth, and texture in every track.
          </p>
          <p className="text-white/60 text-lg md:text-xl drop-shadow">
            AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.
          </p>
        </div>
      </motion.div>

      {/* 5. Reassembly & CTA */}
      <motion.div 
        style={{ opacity: ctaOpacity, y: ctaY }}
        className="sticky top-0 h-screen w-full flex flex-col items-center justify-end pb-32 md:pb-48 px-6 pointer-events-auto"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white/90 mb-4 drop-shadow-lg text-center">
          Hear everything. <br className="md:hidden" />Feel nothing else.
        </h2>
        <p className="text-xl md:text-2xl text-white/80 font-medium mb-10 tracking-tight drop-shadow text-center">
          WH-1000XM6. Designed for focus, crafted for comfort.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <button className="relative px-8 py-3 rounded-full text-base font-semibold text-white overflow-hidden group bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors">
            <span className="absolute inset-0 w-full h-full rounded-full border border-transparent bg-gradient-to-r from-[var(--color-sony-blue)] to-[var(--color-sony-cyan)] opacity-0 group-hover:opacity-100 transition-opacity" style={{ WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "destination-out", maskComposite: "exclude" }}></span>
            <span className="relative z-10 drop-shadow-sm">Experience WH-1000XM6</span>
          </button>
          <a href="#specs" className="text-white/60 hover:text-white transition-colors underline underline-offset-4 text-sm uppercase tracking-widest font-semibold">
            See full specs
          </a>
        </div>
        <p className="mt-8 text-white/40 text-xs text-center max-w-xs">
          Engineered for airports, offices, and everything in between.
        </p>
      </motion.div>

    </div>
  );
}
