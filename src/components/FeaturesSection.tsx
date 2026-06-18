"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import ScrollVideo from "./ScrollVideo";
import ScrollText from "./ScrollText";

function FeatureBlock({ benefit, title, description, src, reverse }: { benefit: string, title: string[], description: string[], src: string, reverse: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Start tracking when the top of the container hits the top of the viewport
    // Stop tracking when the bottom of the container hits the bottom of the viewport
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="h-[300vh] relative w-full">
      <div className="sticky top-0 h-screen flex items-center justify-center w-full">
        <div className="container mx-auto px-6">
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center`}>
            <div className={`flex flex-col justify-center ${reverse ? 'order-2 md:order-2' : 'order-1 md:order-1'}`}>
              <div className="max-w-xl">
                <div className="text-lime-500 font-bold tracking-widest uppercase mb-4 text-sm">{benefit}</div>
                <div className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                  <ScrollText lines={title} />
                </div>
                <div className="text-xl text-gray-600 leading-relaxed">
                  <ScrollText lines={description} />
                </div>
              </div>
            </div>
            <div className={`w-full h-[50vh] md:h-[60vh] ${reverse ? 'order-1 md:order-1' : 'order-2 md:order-2'}`}>
              <ScrollVideo src={src} progress={scrollYProgress} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section className="bg-white text-accent">
      <div className="py-32 container mx-auto px-6 text-center max-w-4xl overflow-hidden">
        <div className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
          <ScrollText lines={["AI-Native Yard", "Operating System"]} />
        </div>
        <div className="text-2xl text-gray-600">
          <ScrollText lines={["From the gate to the dock, Terminal provides the", "real-time visibility and agentic AI capabilities you need", "to run your yard with unprecedented efficiency."]} />
        </div>
      </div>

      <FeatureBlock 
        benefit="Benefit 01"
        title={["At the", "Gate"]}
        description={["Automate check-ins, eliminate paperwork, and", "process drivers faster with our smart gate", "solutions powered by computer vision."]}
        src="https://a.storyblok.com/f/337048/x/5c039660e1/vid_3-3_prerender_1.mp4"
        reverse={false}
      />

      <FeatureBlock 
        benefit="Benefit 02"
        title={["In the", "Yard"]}
        description={["Track assets with pinpoint accuracy. Know exactly", "where every trailer is, whether it's loaded or empty,", "and optimize moves."]}
        src="https://a.storyblok.com/f/337048/x/daeedd63c8/vid_3-5_prerender_1.mp4"
        reverse={true}
      />

      <FeatureBlock 
        benefit="Benefit 03"
        title={["At the", "Dock"]}
        description={["Reduce detention times and keep your warehouse", "flowing smoothly with intelligent dock", "scheduling and door management."]}
        src="https://a.storyblok.com/f/337048/x/5d1992bef6/vid_3-2_prerender_1.mp4"
        reverse={false}
      />
    </section>
  );
}
