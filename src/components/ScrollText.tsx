"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface ScrollTextProps {
  lines: string[];
  className?: string;
}

export default function ScrollText({ lines, className = "" }: ScrollTextProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-10% 0px" });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {lines.map((line, index) => {
        const isLeft = index % 2 === 0;
        return (
          <motion.div
            key={index}
            initial={{ x: isLeft ? "-100%" : "100%", opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: isLeft ? "-100%" : "100%", opacity: 0 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
              delay: index * 0.1 // Slight stagger between lines
            }}
            className="w-full inline-block"
          >
            {line}
          </motion.div>
        );
      })}
    </div>
  );
}
