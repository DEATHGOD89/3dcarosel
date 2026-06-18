"use client";

import { useRef, useEffect } from "react";
import { useScroll, useSpring } from "framer-motion";

import ScrollText from "./ScrollText";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Start tracking from top, end tracking when bottom of hero hits top of screen
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let unsubscribe: () => void;
    let animationFrameId: number;

    const setupScroll = () => {
      unsubscribe = smoothProgress.on("change", (latest) => {
        if (video.duration) {
          if (animationFrameId) cancelAnimationFrame(animationFrameId);
          animationFrameId = requestAnimationFrame(() => {
            if (video) video.currentTime = latest * video.duration;
          });
        }
      });
    };

    if (video.readyState >= 1) {
      setupScroll();
    } else {
      video.addEventListener("loadedmetadata", setupScroll);
    }

    return () => {
      if (unsubscribe) unsubscribe();
      video.removeEventListener("loadedmetadata", setupScroll);
    };
  }, [scrollYProgress]);

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-black text-white">
      {/* Sticky container ensures the hero stays visible while you scroll the first 300vh */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        
        {/* Background Video - Removed green/blue tint (bg-accent) */}
        <div className="absolute inset-0 z-0 bg-black">
          <video 
            ref={videoRef}
            muted 
            playsInline 
            className="w-full h-full object-cover opacity-60"
            src="https://a.storyblok.com/f/337048/x/f0f51ea10f/vid_3-1_prerender_1.mp4"
            preload="metadata"
          />
        </div>

        <div className="container relative z-10 mx-auto px-6 text-center mt-24">
          <div className="text-5xl md:text-8xl font-bold tracking-tighter leading-tight mb-8">
            <ScrollText lines={["The New Industry Standard", "in Yard Operations"]} />
          </div>
          <div className="text-xl md:text-2xl font-medium text-gray-300 max-w-3xl mx-auto mb-10">
            <ScrollText lines={["Terminal is the first AI-native Yard Operating System.", "We connect your gates, docks, and drop lots", "to provide real-time visibility across your operations."]} />
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-4 bg-lime-400 text-accent font-semibold rounded-full hover:bg-lime-300 transition-colors w-full sm:w-auto">
              Get a Demo
            </button>
            <button className="px-8 py-4 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm w-full sm:w-auto">
              Explore YOS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
