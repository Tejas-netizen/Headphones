"use client";

import { useEffect, useRef, useState } from "react";
import { useTransform, useMotionValueEvent, MotionValue } from "framer-motion";

const FRAME_COUNT = 240;

function getFrameUrl(index: number) {
  const paddedIndex = index.toString().padStart(3, "0");
  return `/frames/ezgif-frame-${paddedIndex}.jpg`;
}

interface CanvasSequenceProps {
  scrollYProgress: MotionValue<number>;
}

export default function CanvasSequence({ scrollYProgress }: CanvasSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(FRAME_COUNT).fill(null));
  const currentFrameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const renderRequestedRef = useRef(false);
  const lastFrameIndexRef = useRef<number | null>(null);

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      img.onload = () => {
        imagesRef.current[i - 1] = img;
        loadedCount++;
        setImagesLoaded(loadedCount);
        if (i === 1 || i === Math.round(currentFrameIndex.get())) {
          renderFrame(i);
        }
      };
      img.onerror = () => {
        console.error("Failed to load frame:", getFrameUrl(i));
      };
    }
  }, []);

  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // We keep canvas dimensions matching window dimensions
    const img = imagesRef.current[index - 1];
    if (!img) return;

    // Calculate object-fit: cover equivalent
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;
    
    ctx.drawImage(
      img,
      0, 0, img.width, img.height,
      centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
    );
  };

  useMotionValueEvent(currentFrameIndex, "change", (latest) => {
    const frameIndex = Math.min(FRAME_COUNT, Math.max(1, Math.round(latest)));
    
    if (frameIndex === lastFrameIndexRef.current) return;
    lastFrameIndexRef.current = frameIndex;
    
    if (!renderRequestedRef.current) {
      renderRequestedRef.current = true;
      requestAnimationFrame(() => {
        const targetFrame = lastFrameIndexRef.current;
        if (targetFrame !== null) {
          renderFrame(targetFrame);
        }
        renderRequestedRef.current = false;
      });
    }
  });

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        renderFrame(Math.round(currentFrameIndex.get()));
      }
    };
    
    window.addEventListener("resize", handleResize);
    handleResize(); // initial set
    
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="sticky top-0 left-0 w-full h-screen bg-sony-black overflow-hidden z-0">
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover"
      />
      {imagesLoaded < FRAME_COUNT && (
        <div className="absolute top-4 right-4 text-white/30 text-xs font-mono pointer-events-none">
          Loading frames: {imagesLoaded}/{FRAME_COUNT}
        </div>
      )}
    </div>
  );
}
