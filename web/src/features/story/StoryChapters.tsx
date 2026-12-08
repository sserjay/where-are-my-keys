"use client";

import { CHAPTERS_DATA } from "@/config/chapters.data";
import Image from "next/image";
import { motion } from "motion/react";

export default function StoryChapters() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: 0.2,
        ease: "easeOut",
      }}
      className="mx-auto max-w-6xl space-y-16 sm:space-y-24 lg:space-y-28 px-4 sm:px-6"
    >
      {CHAPTERS_DATA.map((chapter, index) => (
        <div key={chapter.title} className="space-y-12 sm:space-y-16">
          {/* Main Story Chapter Row */}
          <article
            className={`grid items-center gap-6 sm:gap-8 md:grid-cols-2 md:gap-12 ${
              chapter.imageSide === "right"
                ? "md:[&>div:first-child]:order-2"
                : ""
            }`}
          >
            <div className="relative aspect-[1.55] overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <Image
                src="/domovyk.jpeg"
                alt={`A quiet moment from act ${index + 1} of the story`}
                fill
                priority={index === 0}
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <div
              className={`max-w-md ${
                chapter.imageSide === "right" ? "md:justify-self-end" : ""
              }`}
            >
              <p className="mb-3 text-xs uppercase tracking-[.24em] text-primary font-medium">
                {chapter.label}
              </p>
              <h2 className="font-serif text-3xl uppercase leading-none sm:text-4xl lg:text-5xl tracking-tight">
                {chapter.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground/90">
                {chapter.copy}
              </p>
            </div>
          </article>

          {/* Domovyk Lore & Story Explanation Section */}
          {chapter.domovykExplanation && (
            <div className="rounded-3xl border border-border bg-muted/30 p-6 sm:p-10 lg:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />

              <div className="max-w-4xl mx-auto space-y-10">
                {/* Header & Overview */}
                <div className="space-y-4 border-b border-border/60 pb-8">
                  <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary uppercase tracking-wider">
                    Lore & Spirit Guide
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-foreground">
                    {chapter.domovykExplanation.subtitle}
                  </h3>
                  <p className="text-muted-foreground text-base leading-relaxed max-w-3xl">
                    {chapter.domovykExplanation.description}
                  </p>
                </div>

                {/* Lore Core Characteristics */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {chapter.domovykExplanation.lorePoints.map((point) => (
                    <div
                      key={point.title}
                      className="rounded-xl border border-border bg-card/60 p-5 space-y-2.5 hover:bg-card hover:border-primary/20 transition-all duration-300"
                    >
                      <h4 className="font-serif text-lg font-medium text-foreground/90 flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {point.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {point.text}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Warning & Atmospheric Quote */}
                <div className="grid gap-6 md:grid-cols-5 items-center bg-card/50 border border-border/80 rounded-2xl p-6">
                  <div className="md:col-span-3 space-y-2 border-b md:border-b-0 md:border-r border-border pb-4 md:pb-0 md:pr-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-500 flex items-center gap-1.5">
                      Rule of the House
                    </span>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {chapter.domovykExplanation.warning}
                    </p>
                  </div>
                  <div className="md:col-span-2 italic text-center md:text-right pl-0 md:pl-4">
                    <p className="text-sm sm:text-base font-serif text-foreground/80 leading-snug">
                      {chapter.domovykExplanation.quote}
                    </p>
                    <span className="block mt-2 text-xs uppercase tracking-widest text-primary/70">
                      — Slavic Folk Saying
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </motion.section>
  );
}
