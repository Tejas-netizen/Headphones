"use client";

import { useRef } from "react";
import { useScroll, useSpring } from "framer-motion";
import Navbar from "@/components/Navbar";
import CanvasSequence from "@/components/CanvasSequence";
import StoryOverlays from "@/components/StoryOverlays";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: rawScrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scrollYProgress = useSpring(rawScrollYProgress, {
    stiffness: 60,
    damping: 25,
    mass: 0.5,
    restDelta: 0.0001
  });

  return (
    <main className="relative w-full bg-sony-black text-white min-h-screen selection:bg-[var(--color-sony-blue)] selection:text-white">
      <Navbar />
      
      {/* 
        This container is 400vh tall to allow for a long scroll sequence. 
        The CanvasSequence remains sticky inside it, while StoryOverlays
        map their animations to the scroll progress of this container.
      */}
      <div ref={containerRef} className="relative h-[400vh] w-full">
        <CanvasSequence scrollYProgress={scrollYProgress} />
        <StoryOverlays scrollYProgress={scrollYProgress} />
      </div>

      {/* Additional content below sequence if needed */}
      <div className="h-[30vh] bg-sony-black flex items-center justify-center border-t border-white/5 relative z-20">
        <p className="text-white/30 text-sm">© 2026 Sony Electronics Inc. All rights reserved.</p>
      </div>
    </main>
  );
}
