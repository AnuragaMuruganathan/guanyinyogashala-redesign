export const WHATSAPP_NUMBER = "6281337020904";
export const waLink = (msg = "Hello Guan Yin Yoga Shala, I would like to book a class.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const EMAIL = "bali@tuguhotels.com";

export const NAV = [
  { href: "#schedule", label: "Schedule" },
  { href: "#classes", label: "Classes" },
  { href: "#instructors", label: "Instructors" },
  { href: "#events", label: "Events" },
  { href: "#contact", label: "Contact" },
] as const;

export const PRICES = [
  { label: "Walk-in class", price: "IDR 150.000", note: "per person" },
  { label: "10 days pass", price: "IDR 1.350.000", note: "any ten classes" },
  { label: "Private class", price: "IDR 750.000", note: "per person" },
] as const;

export const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
export const TIMES = ["8 AM", "9.30 AM", "11.15 AM", "4.30 PM"] as const;

export type Slot = { name: string; teacher: string; mins: number } | null;

// Week of 6 to 12 December 2026, rows = TIMES, columns = DAYS.
export const SCHEDULE: Slot[][] = [
  [
    null,
    null,
    { name: "Hatha Yoga", teacher: "Edi", mins: 60 },
    null,
    { name: "Sunrise Flow", teacher: "Edi", mins: 60 },
    { name: "Hatha Yoga", teacher: "Nana", mins: 60 },
    { name: "Hatha Yoga", teacher: "Nana", mins: 60 },
  ],
  [
    { name: "Vinyasa Flow", teacher: "Edi", mins: 60 },
    { name: "Vinyasa Flow", teacher: "Fabi", mins: 75 },
    { name: "Slow Flow", teacher: "Nana", mins: 75 },
    { name: "Slow Flow", teacher: "Edi", mins: 75 },
    { name: "Vinyasa Flow", teacher: "Edi", mins: 75 },
    { name: "Vinyasa Flow", teacher: "Nana", mins: 75 },
    { name: "Slow Flow", teacher: "Nana", mins: 75 },
  ],
  [
    { name: "Restorative Yoga", teacher: "Edi", mins: 60 },
    { name: "Yin & Yang Yoga", teacher: "Edi", mins: 60 },
    { name: "Yin Yoga", teacher: "Edi", mins: 60 },
    { name: "Vinyasa Flow", teacher: "Fabi", mins: 60 },
    { name: "Yin Yoga", teacher: "Edi", mins: 60 },
    { name: "Slow Flow", teacher: "Edi", mins: 60 },
    { name: "Vinyasa Flow", teacher: "Nana", mins: 60 },
  ],
  [
    null,
    { name: "Sun Down Flow", teacher: "Nana", mins: 75 },
    { name: "Sun Down Flow", teacher: "Nana", mins: 75 },
    null,
    null,
    null,
    null,
  ],
];

// img: original pose photo (or a crop of the shala) shown on the front of each flip card.
// pos: object-position, chosen so heads and poses are never cut.
export const CLASSES = [
  { name: "Vinyasa Yoga", img: "/img/t-indy.webp", pos: "50% 40%", text: "Postures strung together, moving seamlessly on your own breath." },
  { name: "Vinyasa Flow", img: "/img/t-fabi.webp", pos: "50% 40%", text: "Move from one pose straight into the next, at the teacher’s pace." },
  { name: "Vinyasa & Yin", img: "/img/t-samantha.webp", pos: "50% 50%", text: "Long-held yin poses paired with a strengthening yang flow." },
  { name: "Yin Yoga", img: "/img/t-trang.webp", pos: "50% 50%", text: "Slow, long holds rooted in traditional Chinese medicine." },
  { name: "Hatha Flow", img: "/img/t-marina.webp", pos: "45% 50%", text: "Postures and breathwork, practised slowly with steady holds." },
  { name: "Intro to Ashtanga", img: "/img/t-maxx.webp", pos: "50% 55%", text: "A dynamic, athletic practice with a fixed order of postures." },
  { name: "Restorative Yoga", img: "/img/t-nina.webp", pos: "55% 50%", text: "Passive, meditative poses held for five minutes or more." },
  { name: "Power Vinyasa", img: "/img/t-novi.webp", pos: "50% 50%", text: "Breath-led transitions that connect every movement." },
  { name: "Qigong", img: "/img/shala-1440.webp", pos: "12% 50%", text: "Ancient Chinese moving meditation for body, breath and calm." },
  { name: "Guided Meditation", img: "/img/t-yansha.webp", pos: "50% 55%", text: "Rest the mind in the present and let stress fall away." },
  { name: "Gentle Pilates", img: "/img/shala-1440.webp", pos: "34% 50%", text: "Stretch and strengthen back, waist, shoulders, hips and legs." },
  { name: "Kundalini", img: "/img/t-edi.webp", pos: "50% 55%", text: "Awaken the energy at the base of the spine." },
  { name: "Ashtanga Yoga", img: "/img/shala-1440.webp", pos: "64% 50%", text: "Your own pace, beside the Kang Xi period temple from 1706." },
] as const;

export const TEACHERS = [
  { name: "Novi", img: "/img/t-novi.webp" },
  { name: "Samantha", img: "/img/t-samantha.webp" },
  { name: "Nina", img: "/img/t-nina.webp" },
  { name: "Edi", img: "/img/t-edi.webp" },
  { name: "Maxx", img: "/img/t-maxx.webp" },
  { name: "Yansha", img: "/img/t-yansha.webp" },
  { name: "Trang", img: "/img/t-trang.webp" },
  { name: "Indy", img: "/img/t-indy.webp" },
  { name: "Fabi", img: "/img/t-fabi.webp" },
  { name: "Marina", img: "/img/t-marina.webp" },
] as const;

export const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/guanyinyogabali" },
  { label: "Facebook", href: "https://www.facebook.com/tuguhotels/" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCU7IKW-V_G5OOadcBIXtLJw" },
] as const;
