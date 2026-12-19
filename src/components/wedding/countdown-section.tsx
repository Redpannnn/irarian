"use client";

import Image from "next/image";
import { IMAGES } from "@/lib/wedding-config";
import { Countdown } from "./countdown";
import { Reveal } from "./reveal";

export function CountdownSection() {
  return (
    // overflow-hidden dilepas biar koin bisa menjorok ke section 4
    <section
      id="countdown"
      aria-label="Countdown menuju hari pernikahan"
      className="relative flex min-h-svh flex-col items-center pt-14 sm:pt-16"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${IMAGES.pattern})` }}
      />

      {/*
        corner ornaments — revisi: gedein ~30% (59vh→77vh,
        sm 69vh→90vh, max 728→946px) + nembus ke atas 14%
        (-translate-y-[14%]) — ujungnya nyempil dikit di atas
        garis batas section 2 & 3, sisanya gantung di section 3
      */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[5]">
        <Image
          src={IMAGES.corner}
          alt=""
          width={957}
          height={2202}
          priority
          className="absolute right-0 top-0 h-[77vh] max-h-[946px] w-auto -translate-y-[14%] sm:h-[90vh]"
        />
        <Image
          src={IMAGES.corner}
          alt=""
          width={957}
          height={2202}
          priority
          className="absolute left-0 top-0 h-[77vh] max-h-[946px] w-auto -scale-x-100 -translate-y-[14%] sm:h-[90vh]"
        />
      </div>

      <div className="relative z-20 flex w-full flex-1 flex-col items-center px-6">
      {/*
        couple art — revisi: gedein ~10% (60%→66%,
        max 430→473px) + turunin (mt-8 sm:mt-12)
        + bawah karakter ditimpa gif bunga (flower-overlay,
        animasi) — bungkus relative, gif absolute di bawah
      */}
        <Reveal className="mt-8 w-[66%] max-w-[473px] sm:mt-12">
          <div className="relative">
            <Image
              src={IMAGES.countdownArt}
              alt="Ilustrasi mempelai dengan busana adat Minang"
              width={1228}
              height={1520}
              priority
              className="h-auto w-full drop-shadow-2xl"
            />
            {/* gif bunga — nutupin bagian bawah karakter */}
            <Image
              src={IMAGES.flowerOverlay}
              alt=""
              aria-hidden
              width={400}
              height={400}
              unoptimized
              className="pointer-events-none absolute bottom-[-24%] left-1/2 z-10 w-[126%] max-w-none -translate-x-1/2"
            />
          </div>
        </Reveal>

        {/*
          Countdown: mt-auto -> nempel ke bawah, persis di atas gambar
          rumah (posisi original — ga usah diubah)
          revisi: pt digedein (24/40) — kasih ruang buat gantungan
          bunga dari gif overlay biar label gak ketimpa
          + desktop geser ke bawah (sm:translate-y-8)
        */}
        <Reveal
          delay={0.15}
          className="mt-auto flex w-full flex-col items-center pt-24 sm:translate-y-8 sm:pt-40"
        >
          <p className="font-elegant text-xs uppercase tracking-[0.4em] text-[#6b4e37] sm:text-sm">
            Menuju Hari Bahagia
          </p>
          <div className="mt-4 flex w-full justify-center">
            <Countdown />
          </div>
        </Reveal>

      </div>

      {/*
        house trim — full bleed, tepi kanan & kiri menyentuh tepi halaman.
        Revisi: tepi bawah gambar di-brush (mask gradient fade) biar
        lembut di batas page, nggak hard cut
      */}
      {/*
        revisi: gambar ditarik ke atas (negative margin) sampai nyempil
        di bawah kartu countdown -> countdown mepet gambar rumah
      */}
      <Reveal delay={0.2} className="relative z-10 -mt-10 w-full sm:-mt-16">
        <Image
          src={IMAGES.bottomDeco}
          alt=""
          aria-hidden
          width={1492}
          height={1060}
          className="h-auto w-full"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 80%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 80%, transparent 100%)",
          }}
        />
      </Reveal>

      {/*
        coin ornaments between section 3 and 4
        revisi: digeser turun 50% -> setengah di section 3, setengah di section 4
        (butuh z tinggi + overflow section 3 dilepas biar nggak kepotong)
      */}
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-0 z-30 w-16 translate-y-1/2 sm:w-24">
        <Image
          src={IMAGES.coin}
          alt=""
          width={348}
          height={819}
          className="h-auto w-full"
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 z-30 w-16 -scale-x-100 translate-y-1/2 sm:w-24"
      >
        <Image
          src={IMAGES.coin}
          alt=""
          width={348}
          height={819}
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
