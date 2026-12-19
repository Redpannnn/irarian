"use client";

import { FramedPhoto } from "./framed-photo";
import { Reveal } from "./reveal";
import { IMAGES, WEDDING } from "@/lib/wedding-config";

export function BrideGroomSection() {
  return (
    <section
      id="bride-groom"
      aria-label="Bride dan Groom"
      className="relative flex min-h-svh flex-col items-center overflow-hidden px-6 py-16 sm:py-24"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${IMAGES.pattern})` }}
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        <Reveal>
          <h2 className="font-script text-4xl text-[#5d4230] sm:text-5xl">
            Bride &amp; Groom
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-5 max-w-xl font-elegant text-sm font-medium italic leading-relaxed text-[#4a3626] sm:text-base">
            &ldquo;{WEDDING.quote}&rdquo;
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex flex-col items-center">
          <FramedPhoto src={WEDDING.groom.photo} alt="Foto mempelai pria Vidi Marcson" />
          <h3 className="mt-6 font-script text-3xl text-[#5d4230] sm:text-4xl">
            {WEDDING.groom.name}
          </h3>
          <p className="mt-2 max-w-xs font-elegant text-sm font-medium leading-relaxed text-[#4a3626] sm:text-base">
            {WEDDING.groom.parents}
          </p>
        </Reveal>

        <Reveal delay={0.05} className="my-8 font-script text-4xl text-[#8a6a4b] sm:my-10 sm:text-5xl">
          &amp;
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col items-center">
          <FramedPhoto src={WEDDING.bride.photo} alt="Foto mempelai wanita Hening Ambarwati" />
          <h3 className="mt-6 font-script text-3xl text-[#5d4230] sm:text-4xl">
            {WEDDING.bride.name}
          </h3>
          <p className="mt-2 max-w-xs font-elegant text-sm font-medium leading-relaxed text-[#4a3626] sm:text-base">
            {WEDDING.bride.parents}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
