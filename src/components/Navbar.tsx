"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navBackground = useTransform(
    scrollY,
    [0, 50],
    ["rgba(5, 5, 5, 0)", "rgba(5, 5, 5, 0.75)"]
  );

  const backdropBlur = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(12px)"]
  );

  return (
    <motion.nav
      style={{ backgroundColor: navBackground, backdropFilter: backdropBlur, WebkitBackdropFilter: backdropBlur }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ease-in-out border-b border-white/5`}
    >
      <div className="max-w-[1400px] mx-auto px-6 h-14 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex-1">
          <Link href="/" className="text-white/90 font-medium tracking-tight text-lg hover:text-white transition-colors">
            WH-1000XM6
          </Link>
        </div>

        {/* Center: Links */}
        <div className="hidden md:flex flex-1 justify-center gap-8">
          {["Overview", "Technology", "Noise Cancelling", "Specs", "Buy"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-white/60 text-[13px] tracking-wide hover:text-white/90 transition-colors font-medium"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Right: CTA */}
        <div className="flex-1 flex justify-end">
          <button className="relative px-5 py-1.5 rounded-full text-[13px] font-semibold text-white overflow-hidden group">
            {/* Gradient border effect */}
            <span className="absolute inset-0 w-full h-full rounded-full border border-transparent bg-gradient-to-r from-[var(--color-sony-blue)] to-[var(--color-sony-cyan)] opacity-40 group-hover:opacity-100 transition-opacity" style={{ WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "destination-out", maskComposite: "exclude" }}></span>
            <span className="relative z-10 drop-shadow-sm">Experience WH-1000XM6</span>
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-full z-0"></div>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
