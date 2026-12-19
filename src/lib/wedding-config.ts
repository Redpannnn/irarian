export const IMAGES = {
  cover: "/wedding/cover.png",
  pattern: "/wedding/bg-pattern.png",
  countdownArt: "/wedding/countdown-art.png",
  corner: "/wedding/corner.png",
  bottomDeco: "/wedding/deco-trim.png",
  coin: "/wedding/coin-trim.png",
  frame: "/wedding/frame.png",
  flowerOverlay: "/wedding/flower-overlay.gif",
  divider: "/wedding/divider-soft.png",
  galleryPetals: "/wedding/gallery-petals.png",
  eventSideDeco: "/wedding/event-side-deco.png",
  handsDivider: "/wedding/hands-divider.png",
  rsvpCorner: "/wedding/rsvp-corner.png",
  rsvpOrnament: "/wedding/rsvp-ornament.png",
  wishesBanner: "/wedding/wishes-banner.png",
} as const;

export const WEDDING = {
  // Urutan tampil mengikuti permintaan: Ira & Rian (wanita dulu)
  couple: "Ira & Rian",
  brideShort: "Ira",
  groomShort: "Rian",
  bride: {
    nick: "Ira",
    name: "Ira Safira",
    parents: "Putri dari Bapak Romli & Ibu Mar'ah",
    photo: "/wedding/bride.webp",
  },
  groom: {
    nick: "Rian",
    name: "M.Rian Adi Saputra",
    parents: "Putra dari Bapak Rianto & Ibu Suhaiyah",
    photo: "/wedding/groom.webp",
  },
  dateLabel: "11 Januari 2027",
  // Countdown mengarah ke akad nikah: 11 Januari 2027 pukul 10:10 WIB
  targetISO: "2027-01-11T10:10:00+07:00",
  address:
    "Jl.Kh.Munir KP. Karanganyar RT 001 RW 002, Ds.Singamerta, Kec.Ciruas, Kab.Serang-Banten",
  quote:
    "what greater thing is there for two human souls, than to feel that they are joined for life-to strength each other in all labor. to rest on each other in silent unspeakable memories at the moment of the last parting ? being deeply loved by someone gives you strength, while loving someone deeply gives you.",
} as const;

export const STORY = {
  title: "Our Story",
  intro:
    "Setiap perjalanan cinta punya ceritanya sendiri — inilah cerita kami.",
  body: "Awal pertama kita bertemu pada masa-masa sekolah di tahun 2018, dan menjalin hubungan di tahun ini juga. Sampai sama-sama kita lulus sekolah bareng, tapi setelah lama kita berdua punya kesibukan masing-masing, di tahun 2020 kita sempat mengakhiri hubungan ini. Kita berpisah ngga lama, cuma beberapa bulan doang. Setelah berpisah, kita mutusin buat kembali menjalin hubungan bersama lagi walaupun ngga ada kata balikan hehe. Dari 2021 sampai 2026, akhirnya kita berdua memutuskan untuk melangkah ke jenjang yang lebih serius lagi: menikah di awal tahun 2027. Penantian yang sangat lama dan rumit 😄",
  timeline: [
    { year: "2018", label: "Pertama Bertemu" },
    { year: "2020", label: "Ujian & Jeda" },
    { year: "2021", label: "Bersama Lagi" },
    { year: "2027", label: "Selamanya" },
  ],
} as const;

export const GALLERY = [
  {
    src: "/wedding/groom.webp",
    alt: "Mempelai pria Rian mengenakan beskap navy bersulam emas",
  },
  {
    src: "/wedding/bride.webp",
    alt: "Mempelai wanita Ira dengan mahkota pengantin emas",
  },
  {
    src: "/wedding/gallery-3.jpg",
    alt: "Ira dan Rian berdiri berdampingan dengan busana adat",
  },
  {
    src: "/wedding/gallery-4.jpg",
    alt: "Potret lengkap Ira dan Rian berbusana adat Minang",
  },
] as const;

export const EVENTS = [
  {
    title: "Akad Nikah",
    day: "Senin",
    date: "11 Januari 2027",
    time: "Pukul 10:10 WIB",
    venue: "Kediaman Mempelai Wanita",
    address:
      "Jl.Kh.Munir KP. Karanganyar RT 001 RW 002, Ds.Singamerta, Kec.Ciruas, Kab.Serang-Banten",
    maps: "https://maps.app.goo.gl/DrCt8fSk6AmMX55s7",
  },
  {
    title: "Resepsi",
    day: "Senin",
    date: "11 Januari 2027",
    time: "Sepulang Akad s.d. Selesai",
    venue: "Kediaman Mempelai Wanita",
    address:
      "Jl.Kh.Munir KP. Karanganyar RT 001 RW 002, Ds.Singamerta, Kec.Ciruas, Kab.Serang-Banten",
    maps: "https://maps.app.goo.gl/DrCt8fSk6AmMX55s7",
  },
] as const;
