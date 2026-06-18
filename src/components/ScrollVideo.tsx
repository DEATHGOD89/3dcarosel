"use client";

import { useRef, useEffect } from "react";
import { MotionValue, useSpring } from "framer-motion";

interface ScrollVideoProps {
  src: string;
  progress: MotionValue<number>;
}

export default function ScrollVideo({ src, progress }: ScrollVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Apply a spring physics smoother to the raw scroll progress
  const smoothProgress = useSpring(progress, {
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
          // Use requestAnimationFrame to ensure smooth 60fps updates without dropping frames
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
  }, [progress]);

  return (
    <div className="w-full h-full rounded-2xl overflow-hidden bg-accent/10 shadow-2xl relative">
      <video
        ref={videoRef}
        src={src}
        className="w-full h-full object-cover"
        muted
        playsInline
        preload="metadata"
      />
    </div>
  );
}
