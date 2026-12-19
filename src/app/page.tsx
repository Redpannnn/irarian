"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CoverSection } from "@/components/wedding/cover-section";
import { CoupleSection } from "@/components/wedding/couple-section";
import { CountdownSection } from "@/components/wedding/countdown-section";
import { BrideGroomSection } from "@/components/wedding/bride-groom-section";
import { GallerySection } from "@/components/wedding/gallery-section";
import { EventSection } from "@/components/wedding/event-section";
import { RsvpSection } from "@/components/wedding/rsvp-section";
import { IMAGES, WEDDING } from "@/lib/wedding-config";

export default function Home() {
  const [opened, setOpened] = useState(false);

  // Always start at the cover on a fresh load (scroll restoration would
  // otherwise land mid-page while the invitation is still locked)
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  // Lock scrolling until the guest opens the invitation
  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const handleOpen = useCallback(() => {
    setOpened(true);
    // Konten (mulai dari section couple) langsung jadi puncak halaman
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="flex min-h-screen flex-col bg-[#efe6d6]">
      {/*
        Cover hanya tampil di awal (sebelum undangan dibuka).
        Setelah tombol Open Invitation diklik, overlay ini fade-out
        dan di-unmount permanen — jadi tidak muncul lagi walau di-scroll ke atas.
      */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            key="cover-overlay"
            className="fixed inset-0 z-50"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <CoverSection onOpen={handleOpen} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-1 flex-col" inert={!opened}>
        <CoupleSection />
        <CountdownSection />
        <BrideGroomSection />

        {/*
          pembatas lembut antara section 4 (bride & groom) dan 5 (gallery).
          revisi: tinggi dibatasi (h-20/h-48) + object-cover biar seluruh
          band mangkrak DI DALAM area pattern section (gak ada gap polos
          antara section lagi) + mask segitiga (transparan→pekat→transparan)
          → fade nyatu ke pattern kayak brush. Puncak band tepat di garis
          batas section, sekalian nutupin seam pattern
        */}
        <div aria-hidden className="relative -my-10 h-20 sm:-my-24 sm:h-48">
          <Image
            src={IMAGES.divider}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-60"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 50%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 50%, transparent 100%)",
            }}
          />
        </div>

        <GallerySection />
        <EventSection />
        <RsvpSection />

        <footer className="relative mt-auto overflow-hidden bg-[#4a3626] text-[#f6ecd9]">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-2 px-6 py-12 text-center">
            <p className="font-script text-4xl text-[#f6ecd9]">
              {WEDDING.groomShort} &amp; {WEDDING.brideShort}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.4em] text-[#e4c891]">
              10 &middot; 07 &middot; 2027
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[#d8c3a5] sm:text-sm">
              Merupakan suatu kehormatan dan kebahagiaan bagi kami sekeluarga
              apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa
              restu kepada kedua mempelai.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
