"use client";

import Image from "next/image";
import { Heart } from "lucide-react";
import { IMAGES, STORY, WEDDING } from "@/lib/wedding-config";
import { Reveal } from "./reveal";

/**
 * Slide "Our Story" — disisipkan setelah Detail Acara, sebelum RSVP.
 * Desain: wallpaper pattern sama seperti section lain, judul script,
 * kartu cream berisi cerita + timeline kecil 2018→2020→2021→2027,
 * ditutup divider tangan mempelai biar nyambung ke section RSVP.
 */
export function StorySection() {
  return (
    <section
      id="story"
      aria-label="Cerita kami"
      className="relative flex min-h-svh flex-col items-center overflow-hidden px-6 py-16 sm:py-24"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${IMAGES.pattern})` }}
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        <Reveal className="flex flex-col items-center">
          <h2 className="font-script text-4xl text-[#5d4230] sm:text-5xl">
            {STORY.title}
          </h2>
          <p className="mt-3 max-w-md font-elegant text-sm font-medium italic text-[#4a3626] sm:text-base">
            {STORY.intro}
          </p>
        </Reveal>

        {/* Timeline singkat perjalanan hubungan */}
        <Reveal delay={0.1} className="mt-8 w-full">
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {STORY.timeline.map((t) => (
              <li
                key={t.year}
                className="flex flex-col items-center rounded-xl border border-[#caa870]/70 bg-[#f8f0e1]/85 px-2 py-3 shadow-sm backdrop-blur-sm"
              >
                <span className="font-elegant text-lg font-semibold tabular-nums text-[#5d4230] sm:text-xl">
                  {t.year}
                </span>
                <span className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-[#8a6a4b] sm:text-[11px]">
                  {t.label}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Kartu cerita lengkap */}
        <Reveal delay={0.15} className="mt-6 w-full">
          <div className="relative rounded-2xl border border-[#caa870]/70 bg-[#f8f0e1]/85 p-6 text-left shadow-md backdrop-blur-sm sm:p-8">
            <Heart
              aria-hidden
              className="pointer-events-none absolute -top-3 left-1/2 size-7 -translate-x-1/2 rounded-full bg-[#5d4230] p-1.5 text-[#f6ecd9]"
            />
            <p className="font-elegant text-sm font-medium leading-relaxed text-[#4a3626] sm:text-base">
              {STORY.body}
            </p>
            <p className="mt-5 text-right font-script text-2xl text-[#8a6a4b] sm:text-3xl">
              {WEDDING.couple}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-8 w-full">
          <Image
            src={IMAGES.handsDivider}
            alt=""
            aria-hidden
            width={1468}
            height={623}
            className="mx-auto h-auto w-full sm:max-w-md"
          />
        </Reveal>
      </div>
    </section>
  );
}
