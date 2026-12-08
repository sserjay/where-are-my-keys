import Image from "next/image";

export default function ProductionStill() {
  return (
    <section
      aria-label="Behind the scenes production gallery"
      className="mx-auto max-w-6xl space-y-4"
    >
      {/* 4-Image Cinematic Grid Collage */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
        {/* Main large wide still (Hero) */}
        <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card sm:col-span-8 sm:aspect-auto sm:h-105">
          <Image
            src="/bts-3.jpg" // Main wide film still or directing shot
            alt="Director and crew setting up a scene on the cottage set"
            fill
            sizes="(max-width: 640px) 100vw, 66vw"
            className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
            priority
          />
        </div>

        {/* Tall portrait / detail still */}
        <div className="relative aspect-4/5 overflow-hidden rounded-xl border border-border bg-card sm:col-span-4 sm:aspect-auto sm:h-105">
          <Image
            src="/bts-10.jpg" // Puppet close-up or practical effects detail
            alt="Behind the scenes puppet adjustments on the Domovyk"
            fill
            sizes="(max-width: 640px) 100vw, 33vw"
            className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>

        {/* Bottom left medium-wide still */}
        <div className="relative aspect-3/2 overflow-hidden rounded-xl border border-border bg-card sm:col-span-5 sm:aspect-auto sm:h-70">
          <Image
            src="/bts-11.jpg" // Lighting or camera setup
            alt="Camera crew adjusting low-light angles near the hearth"
            fill
            sizes="(max-width: 640px) 100vw, 42vw"
            className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>

        {/* Bottom right wide candid still */}
        <div className="relative aspect-3/2 overflow-hidden rounded-xl border border-border bg-card sm:col-span-7 sm:aspect-auto sm:h-70">
          <Image
            src="/bts-9.jpg" // Cast & crew candid moment
            alt="The cast and crew candidly reviewing a take"
            fill
            sizes="(max-width: 640px) 100vw, 58vw"
            className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>
      </div>
    </section>
  );
}
