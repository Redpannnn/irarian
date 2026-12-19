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
  groomShort: "Vidi",
  brideShort: "Hening",
  groom: {
    name: "Vidi Marcson",
    parents: "Putra dari H. Heru Setiawan & Ibu Siti Amizah",
    photo: "/wedding/groom.webp",
  },
  bride: {
    name: "Hening Ambarwati",
    parents: "Putri dari H. Ahmad Anto & Ibu Rani Anjani",
    photo: "/wedding/bride.webp",
  },
  dateLabel: "10 Juli 2027",
  targetISO: "2027-07-10T08:00:00+07:00",
  quote:
    "what greater thing is there for two human souls, than to feel that they are joined for life-to strength each other in all labor. to rest on each other in silent unspeakable memories at the moment of the last parting ? being deeply loved by someone gives you strength, while loving someone deeply gives you.",
} as const;

export const GALLERY = [
  {
    src: "/wedding/groom.webp",
    alt: "Vidi Marcson mengenakan beskap navy bersulam emas",
  },
  {
    src: "/wedding/bride.webp",
    alt: "Hening Ambarwati dengan mahkota pengantin emas",
  },
  {
    src: "/wedding/gallery-3.jpg",
    alt: "Vidi dan Hening berdiri berdampingan dengan busana adat",
  },
  {
    src: "/wedding/gallery-4.jpg",
    alt: "Potret lengkap Vidi dan Hening berbusana adat Minang",
  },
] as const;

export const EVENTS = [
  {
    title: "Akad Nikah",
    day: "Sabtu",
    date: "10 Juli 2027",
    time: "08.00 - 10.00 WIB",
    venue: "Kediaman Mempelai Wanita",
    address: "Jl. Bundo Kandung No. 21, Bukittinggi, Sumatera Barat",
    maps: "https://www.google.com/maps/search/?api=1&query=Bukittinggi%2C%20Sumatera%20Barat",
  },
  {
    title: "Resepsi",
    day: "Sabtu",
    date: "10 Juli 2027",
    time: "11.00 - 14.00 WIB",
    venue: "Balai Pertemuan Kemuning",
    address: "Jl. Raya Minangkabau No. 10, Padang Panjang, Sumatera Barat",
    maps: "https://www.google.com/maps/search/?api=1&query=Padang%20Panjang%2C%20Sumatera%20Barat",
  },
] as const;
