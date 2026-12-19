"use client";

import Image from "next/image";
import { IMAGES, MEDIA } from "@/lib/wedding-config";

/**
 * Revisi: semua teks & tombol maps di slide Detail Acara dihapus.
 * Sekarang isinya cuma gambar EVENT.jpg (1080x1920) yang sudah
 * memuat seluruh detail acara (Akad Nikah & Resepsi + lokasi).
 */
export function EventSection() {
  return (
    <section
      id="event"
      aria-label="Detail acara"
      className="relative flex flex-col items-center overflow-hidden px-6 py-14 sm:py-20"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${IMAGES.pattern})` }}
      />

      <div className="relative z-10 w-full max-w-md">
        <Image
          src={MEDIA.event}
          alt="Detail acara pernikahan Ira & Rian: Akad Nikah dan Resepsi, Senin 11 Januari 2027, di kediaman mempelai wanita, Ciruas, Serang-Banten"
          width={1080}
          height={1920}
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
