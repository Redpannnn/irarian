"use client";

import Image from "next/image";
import { CalendarDays, Clock, Heart, MapPin, PartyPopper } from "lucide-react";
import { EVENTS, IMAGES } from "@/lib/wedding-config";
import { Reveal } from "./reveal";

const ICONS = [Heart, PartyPopper];

export function EventSection() {
  return (
    <section
      id="event"
      aria-label="Detail acara"
      className="relative flex min-h-svh flex-col items-center overflow-hidden px-6 py-16 sm:py-24"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${IMAGES.pattern})` }}
      />

      {/*
        hiasan samping kiri & kanan (mirror) — dari pojok atas sampai pojok
        bawah section. z-[1] → di atas wallpaper, di bawah kartu acara (z-10)
      */}
      <Image
        src={IMAGES.eventSideDeco}
        alt=""
        aria-hidden
        width={581}
        height={4210}
        className="pointer-events-none absolute right-0 top-0 z-[1] h-full w-auto max-w-none"
      />
      <Image
        src={IMAGES.eventSideDeco}
        alt=""
        aria-hidden
        width={581}
        height={4210}
        className="pointer-events-none absolute left-0 top-0 z-[1] h-full w-auto max-w-none -scale-x-100"
      />

      <div className="relative z-10 flex w-full flex-col items-center">
        <Reveal className="flex flex-col items-center">
          <h2 className="font-script text-4xl text-[#5d4230] sm:text-5xl">
            Detail Acara
          </h2>
          <p className="mt-3 max-w-md text-center font-elegant text-sm font-medium italic text-[#4a3626] sm:text-base">
            Dengan memohon rahmat dan ridha Tuhan Yang Maha Esa, kami mengundang
            Bapak/Ibu/Saudara/i pada rangkaian acara berikut.
          </p>
        </Reveal>

        <div className="mt-10 grid w-full max-w-3xl gap-4 sm:grid-cols-2 sm:gap-6">
          {EVENTS.map((e, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal
                key={e.title}
                delay={0.1 * (i + 1)}
                className={`h-full ${i === 1 ? "order-3 sm:order-2" : ""}`}
              >
                <div className="flex h-full flex-col items-center rounded-2xl border border-[#caa870]/70 bg-[#f8f0e1]/85 p-6 text-center shadow-md backdrop-blur-sm sm:p-8">
                  <div className="flex size-12 items-center justify-center rounded-full bg-[#5d4230] text-[#f6ecd9]">
                    <Icon className="size-5" aria-hidden />
                  </div>
                  <h3 className="mt-4 font-script text-3xl text-[#5d4230]">{e.title}</h3>
                  <div className="mt-4 flex w-full flex-col gap-2 font-elegant text-sm text-[#6b4e37] sm:text-base">
                    <p className="flex items-center justify-center gap-2">
                      <CalendarDays className="size-4 shrink-0 text-[#8a6a4b]" aria-hidden />
                      {e.day}, {e.date}
                    </p>
                    <p className="flex items-center justify-center gap-2">
                      <Clock className="size-4 shrink-0 text-[#8a6a4b]" aria-hidden />
                      {e.time}
                    </p>
                    <p className="flex items-start justify-center gap-2">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-[#8a6a4b]" aria-hidden />
                      <span>
                        {e.venue}
                        <br />
                        <span className="text-[13px] leading-snug text-[#8a6a4b]">
                          {e.address}
                        </span>
                      </span>
                    </p>
                  </div>
                  <a
                    href={e.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#5d4230] px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-[#f6ecd9] shadow transition-all hover:scale-105 hover:bg-[#6d5039]"
                  >
                    <MapPin className="size-3.5" aria-hidden />
                    Lihat Lokasi
                  </a>
                </div>
              </Reveal>
            );
          })}

          {/*
            gambar tangan mempelai — mobile: full-bleed kiri→kanan page,
            di antara kartu akad & resepsi. Desktop: kartu berdampingan,
            jadi gambarnya tampil di bawah baris kartu (col-span-2).
            -mx-6 = breakout keluar padding section (bukan translate, biar
            gak konflik sama transform framer-motion di Reveal)
          */}
          <Reveal
            delay={0.15}
            className="order-2 -mx-6 w-auto sm:order-3 sm:col-span-2 sm:mx-0"
          >
            <Image
              src={IMAGES.handsDivider}
              alt=""
              aria-hidden
              width={1468}
              height={623}
              className="mx-auto h-auto w-full sm:max-w-xl"
            />
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <p className="mt-8 text-center font-elegant text-xs italic text-[#8a6a4b] sm:text-sm">
            Dress code: nuansa cokelat, navy, atau cream. Mohon hadir tepat waktu.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
