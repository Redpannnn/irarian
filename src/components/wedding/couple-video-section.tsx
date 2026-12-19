"use client";

import { useEffect, useRef } from "react";
import { IMAGES, MEDIA } from "@/lib/wedding-config";

/**
 * Revisi: slide couple (nama mempelai), countdown, dan detail mempelai
 * digabung jadi SATU slide berupa video COUPLE.mp4 (1080x5760, 3 scene
 * vertikal — nama, countdown, bride & groom).
 *
 * Video ditampilkan penuh (tinggi mengikuti rasio, ~2.4 layar di HP),
 * autoplay + muted + loop biar jalan otomatis seperti slide animasi.
 * Background pattern di belakangnya nutupin area kosong di desktop,
 * karena videonya dibatasi max-w-md biar proporsinya tetap pas.
 */
export function CoupleVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Safeguard autoplay: beberapa browser menahan autoplay kalau atribut
  // `muted` belum ke-set sebagai property saat video siap.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const tryPlay = video.play();
    if (tryPlay) tryPlay.catch(() => {});
  }, []);

  return (
    <section
      id="couple"
      aria-label="Mempelai, countdown, dan detail mempelai"
      className="relative flex flex-col items-center overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${IMAGES.pattern})` }}
      />

      <video
        ref={videoRef}
        className="relative z-10 block h-auto w-full max-w-md"
        src={MEDIA.coupleVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        controlsList="nodownload"
      />
    </section>
  );
}
