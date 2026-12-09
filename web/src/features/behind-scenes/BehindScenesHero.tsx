"use client";

import { motion } from "motion/react";

export default function BehindScenesHero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: 0.2,
        ease: "easeOut",
      }}
      className="mx-auto grid items-center gap-5 border-b border-border pb-9 sm:gap-8 sm:pb-12 md:grid-cols-[1.2fr_.8fr] md:gap-12"
    >
      <div className="relative aspect-[1.55] w-full overflow-hidden rounded-xl border border-border bg-black shadow-sm">
        <video
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          poster="/bts-1.jpeg"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/bts-video.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="max-w-md pt-1 md:pt-2">
        <h2 className="max-w-xs font-serif text-3xl uppercase leading-[.95] sm:text-4xl">
          Behind the camera
        </h2>
        <p className="mt-4 font-serif text-lg italic leading-relaxed text-muted-foreground">
          “I wanted the house to feel like a character — living, watchful and
          just a little odd.”
        </p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          A glimpse at the thinking and craft that shaped the world of Where Are
          My Keys?
        </p>
      </div>
    </motion.section>
  );
}
