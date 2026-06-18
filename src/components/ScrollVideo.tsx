"use client";

import { useRef, useEffect } from "react";
import { MotionValue } from "framer-motion";

interface ScrollVideoProps {
  src: string;
  progress: MotionValue<number>;
}

export default function ScrollVideo({ src, progress }: ScrollVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let unsubscribe: () => void;

    const setupScroll = () => {
      unsubscribe = progress.on("change", (latest) => {
        if (video.duration) {
          // Play the video forward as we scroll down, reverse as we scroll up
          video.currentTime = latest * video.duration;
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
