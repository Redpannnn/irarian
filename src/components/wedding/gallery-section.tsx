"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GALLERY, IMAGES } from "@/lib/wedding-config";
import { Reveal } from "./reveal";

export function GallerySection() {
  const [selected, setSelected] = useState(0);

  return (
    <section
      id="gallery"
      aria-label="Galeri foto"
      className="relative flex min-h-svh flex-col items-center overflow-hidden px-6 py-16 sm:py-24"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${IMAGES.pattern})` }}
      />

      {/*
        taburan kelopak bunga — di ATAS wallpaper/pattern (z-[1])
        tapi di BAWAH gambar gallery (konten z-10)
      */}
      <Image
        src={IMAGES.galleryPetals}
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover"
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        <Reveal>
          <h2 className="font-script text-4xl text-[#5d4230] sm:text-5xl">
            Our Gallery
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 w-full">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border-4 border-[#f8f0e1] shadow-xl ring-1 ring-[#caa870]/70">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0"
              >
                <Image
                  src={GALLERY[selected].src}
                  alt={GALLERY[selected].alt}
                  fill
                  sizes="(max-width: 640px) 90vw, 448px"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-4 w-full">
          <div className="grid grid-cols-4 gap-2 sm:gap-3" role="tablist" aria-label="Pilih foto">
            {GALLERY.map((g, i) => (
              <button
                key={g.src}
                type="button"
                role="tab"
                aria-selected={selected === i}
                aria-label={`Tampilkan foto ${i + 1}`}
                onClick={() => setSelected(i)}
                className={`relative aspect-square overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                  selected === i
                    ? "border-[#8a6a4b] opacity-100 shadow-md"
                    : "border-transparent opacity-75 hover:opacity-100"
                }`}
              >
                <Image src={g.src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
