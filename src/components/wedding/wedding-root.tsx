"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CoverSection } from "./cover-section";
import { CoupleVideoSection } from "./couple-video-section";
import { GallerySection } from "./gallery-section";
import { EventSection } from "./event-section";
import { StorySection } from "./story-section";
import { RsvpSection } from "./rsvp-section";
import { ClosingSection } from "./closing-section";
import GuestManager from "./guest-manager";

/**
 * Router root:
 *   /           → undangan
 *   /?manage    → guest manager (daftar tamu + RSVP, tema cokelat/cream)
 *
 * Nama tamu di cover diisi lewat link /?to=<kode-tamu> (dibuat di
 * guest manager). Kode dicek ke database (Tabel Guest); kalau kode
 * tidak terdaftar, tampil apa adanya dari URL atau "Tamu Undangan".
 */
export function WeddingRoot() {
  const params = useSearchParams();

  // ── Mode guest manager (?manage di URL) ──
  if (params.get("manage") !== null) {
    return <GuestManager />;
  }

  return <Invitation />;
}

function Invitation() {
  const searchParams = useSearchParams();
  const code = (searchParams.get("to") ?? searchParams.get("nama") ?? "").trim();

  const [opened, setOpened] = useState(false);
  // Nama tamu hasil lookup (null = belum/belum perlu lookup)
  const [resolvedName, setResolvedName] = useState<string | null>(null);

  // Nama default: literal dari URL ?to=..., atau "Tamu Undangan"
  const literalName = code
    ? decodeURIComponent(code).replace(/\+/g, " ")
    : "Tamu Undangan";
  const guestName = resolvedName ?? literalName;

  // Resolusi nama tamu: /?to=<kode> → cek ke database.
  // Kalau kode tidak terdaftar → tetap pakai literal dari URL.
  useEffect(() => {
    if (!code) return;
    let alive = true;
    fetch(`/api/guests/lookup?code=${encodeURIComponent(code.toLowerCase())}`)
      .then((r) => r.json())
      .then((data: { name?: string | null }) => {
        if (alive) setResolvedName(data?.name ?? literalName);
      })
      .catch(() => {
        if (alive) setResolvedName(literalName);
      });
    return () => {
      alive = false;
    };
  }, [code, literalName]);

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
            <CoverSection onOpen={handleOpen} guestName={guestName} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-1 flex-col" inert={!opened}>
        {/*
          Revisi: slide couple (nama), countdown, dan detail mempelai
          digabung jadi SATU slide video (COUPLE.mp4).
        */}
        <CoupleVideoSection />

        <GallerySection />
        <EventSection />
        <StorySection />
        <RsvpSection />

        {/*
          Revisi: slide penutup baru menggantikan footer lama —
          ucapan terima kasih atas kedatangan + nama mempelai.
        */}
        <ClosingSection />
      </div>
    </main>
  );
}
