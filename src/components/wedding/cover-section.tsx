"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { IMAGES, WEDDING } from "@/lib/wedding-config";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: "easeOut" as const },
});

export function CoverSection({
  onOpen,
  guestName = "Tamu Undangan",
}: {
  onOpen: () => void;
  guestName?: string;
}) {
  return (
    <section
      id="cover"
      aria-label="Sampul undangan pernikahan"
      className="relative flex h-svh items-center justify-center overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${IMAGES.cover})` }}
      />

      {/*
        Nama mempelai & tanggal:
        - phone: udah pas, nggak diubah (47px, bottom-[35vh])
        - desktop: dikecilin 15% (76→65px, & 29→25px, tanggal 13→11px)
          & diturunin dikit (bottom 35vh → 31vh)
        Revisi: urutan nama jadi Ira & Rian (wanita dulu),
        dan di bawah tanggal ada blok "Kepada Yth. <nama tamu>" —
        nama tamu diisi lewat guest manager (link /?to=kode-tamu)
      */}
      <div
        className="absolute inset-x-0 bottom-[35vh] z-10 flex flex-col items-center px-6 text-center md:bottom-[31vh]"
        style={{
          // halo krem kuat (efek stiker papercut) biar tulisan tetap kebaca
          // kalau menempel di atas gambar rumah
          textShadow:
            "0 0 4px rgba(248,240,225,1), 0 0 9px rgba(248,240,225,1), 0 0 16px rgba(248,240,225,0.92), 0 0 26px rgba(248,240,225,0.7)",
        }}
      >
        <motion.h1
          {...fade(0)}
          className="font-script text-[47px] leading-tight text-[#5d4230] sm:text-[58px] md:text-[65px]"
        >
          {WEDDING.brideShort}
        </motion.h1>

        <motion.p
          {...fade(0.3)}
          className="my-1 font-script text-[24px] text-[#8a6a4b] sm:text-[29px] md:text-[25px]"
        >
          &amp;
        </motion.p>

        <motion.h2
          {...fade(0.3)}
          className="font-script text-[47px] leading-tight text-[#5d4230] sm:text-[58px] md:text-[65px]"
        >
          {WEDDING.groomShort}
        </motion.h2>

        <motion.p
          {...fade(0.45)}
          className="mt-3 font-elegant text-[12px] tracking-[0.25em] text-[#6b4e37] sm:text-[13px] md:text-[11px]"
        >
          {WEDDING.dateLabel}
        </motion.p>

        {/* Blok tamu: Kepada Yth. + nama (dari guest manager, ?to=kode) */}
        <motion.div {...fade(0.55)} className="mt-4 flex flex-col items-center">
          <p className="font-elegant text-[10px] uppercase tracking-[0.3em] text-[#6b4e37] sm:text-[11px]">
            Kepada Yth.
          </p>
          <p className="mt-0.5 max-w-[86vw] break-words font-script text-[26px] leading-snug text-[#5d4230] sm:text-[30px] md:text-[28px]">
            {guestName}
          </p>
        </motion.div>
      </div>

      {/*
        Tombol Open Invitation: scale 0.575 (revisi: digedein +15%),
        posisinya diturunkan sampai berada di area gambar rumah
        di bagian bawah sampul
      */}
      <motion.div
        {...fade(0.7)}
        className="absolute inset-x-0 bottom-[18vh] z-10 flex scale-[0.575] justify-center"
      >
        <motion.div
          animate={{ scale: [1, 1.045, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Button
            onClick={onOpen}
            size="lg"
            className="h-auto rounded-full border border-[#caa870] bg-[#5d4230] px-9 py-3 text-sm tracking-[0.18em] text-[#f6ecd9] shadow-xl transition-colors hover:bg-[#6d5039] sm:text-base"
          >
            Open Invitation
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
