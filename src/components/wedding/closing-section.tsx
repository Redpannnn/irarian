"use client";

import { WEDDING } from "@/lib/wedding-config";

/**
 * Revisi: slide penutup BARU — pengganti footer lama.
 * Slide terakhir setelah RSVP: ucapan terima kasih atas kedatangan
 * tamu, ditutup nama mempelai & tanggal. Tema warna mengikuti footer
 * lama (cokelat tua + cream) biar nyambung sama identitas undangan.
 */
export function ClosingSection() {
  return (
    <section
      id="closing"
      aria-label="Penutup dan ucapan terima kasih"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[#4a3626] px-6 py-16 text-center text-[#f6ecd9]"
    >
      {/*
        hiasan sudut lembut — pakai ornamen RSVP yang sudah ada di repo,
        ditempel diagonal di pojok atas & bawah biar slide penutup
        terasa punya frame yang sama seperti section lain
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 12%, rgba(202,168,112,0.35) 0%, transparent 34%), radial-gradient(circle at 82% 88%, rgba(202,168,112,0.35) 0%, transparent 34%)",
        }}
      />

      <div className="relative z-10 flex max-w-md flex-col items-center">
        <p className="font-elegant text-[10px] uppercase tracking-[0.4em] text-[#e4c891] sm:text-[11px]">
          With Love
        </p>

        <h2 className="mt-3 font-script text-5xl leading-tight sm:text-6xl">
          Terima Kasih
        </h2>

        <p className="mt-6 text-sm leading-relaxed text-[#e9dcc4] sm:text-base">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami sekeluarga
          apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa
          restu kepada kedua mempelai.
        </p>

        <p className="mt-4 text-sm leading-relaxed text-[#e9dcc4] sm:text-base">
          Atas kehadiran, doa, dan dukungan yang telah diberikan, kami
          mengucapkan terima kasih yang sebesar-besarnya. Semoga Tuhan Yang
          Maha Esa membalas setiap kebaikan dengan berkah dan kebahagiaan
          yang berlipat ganda.
        </p>

        <div className="mt-8 h-px w-24 bg-[#caa870]/60" aria-hidden />

        <p className="mt-8 text-xs uppercase tracking-[0.3em] text-[#e4c891]">
          Kami yang berbahagia,
        </p>
        <p className="mt-2 font-script text-4xl text-[#f6ecd9] sm:text-5xl">
          {WEDDING.couple}
        </p>
        <p className="mt-3 text-xs tracking-[0.35em] text-[#d8c3a5]">
          {WEDDING.dateLabel}
        </p>
      </div>
    </section>
  );
}
