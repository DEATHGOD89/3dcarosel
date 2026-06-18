"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function IntroLoader({ onComplete }: { onComplete?: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Lock scroll while intro is playing
    document.body.style.overflow = "hidden";
    
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        document.body.style.overflow = "unset";
        if (onComplete) onComplete();
      }, 800); // Wait for fade out animation
    }, 2500); // 2.5 seconds drawing time

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "unset";
    };
  }, [onComplete]);

  if (!isVisible) {
    // Render the fade-out state
    return (
      <motion.div 
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 0, y: "-100%" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed inset-0 z-50 bg-accent flex items-center justify-center pointer-events-none"
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-accent flex flex-col items-center justify-center pointer-events-auto">
      <div className="w-64 h-32 relative">
        <svg 
          viewBox="0 0 200 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_0_15px_rgba(163,230,53,0.5)]"
        >
          {/* Truck Cab */}
          <motion.path
            d="M 140 70 L 140 40 L 160 40 L 175 60 L 175 80 L 140 80 Z"
            stroke="#a3e635" // lime-400
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
          />
          {/* Trailer */}
          <motion.path
            d="M 20 80 L 20 20 L 130 20 L 130 80 Z"
            stroke="#a3e635"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
          {/* Wheels */}
          <motion.circle
            cx="40"
            cy="80"
            r="10"
            stroke="#a3e635"
            strokeWidth="3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 1.2 }}
          />
          <motion.circle
            cx="110"
            cy="80"
            r="10"
            stroke="#a3e635"
            strokeWidth="3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 1.4 }}
          />
          <motion.circle
            cx="155"
            cy="80"
            r="10"
            stroke="#a3e635"
            strokeWidth="3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 1.6 }}
          />
        </svg>
      </div>
      
      {/* Loading Text */}
      <motion.div 
        className="mt-8 text-lime-400 font-mono tracking-[0.3em] text-sm uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.5, 1] }}
        transition={{ duration: 1.5, times: [0, 0.4, 0.7, 1], repeat: Infinity }}
      >
        Initializing YOS...
      </motion.div>
    </div>
  );
}
