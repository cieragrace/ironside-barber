/**
 * Ironside Barber Co. — single source of truth for site content.
 * FICTIONAL demo data for the Ciera Grace Consulting portfolio.
 * Swap copy / images here without touching component markup.
 */

export const site = {
  name: "Ironside Barber Co.",
  shortName: "Ironside",
  tagline: "Classic cuts. Modern edge.",
  established: "2019",
  neighborhood: "RiNo · Five Points, Denver",
  address: "2747 Larimer St, Denver, CO 80205",
  phone: "(303) 555-0142",
  phoneHref: "tel:+13035550142",
  email: "hello@ironsidebarber.co",
  instagram: "@ironsidebarber",
  instagramUrl: "#",
  bookingUrl: "#book",
  url: "https://ironsidebarber.co",
} as const;

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Barbers", href: "#barbers" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
] as const;

export const services = [
  {
    name: "Signature Cut",
    price: "$40",
    desc: "Consultation, tailored cut, hot-towel finish & style.",
  },
  {
    name: "Skin Fade",
    price: "$45",
    desc: "Crisp, blended fade from skin to length. Razor-clean edges.",
  },
  {
    name: "Beard Trim & Line-Up",
    price: "$25",
    desc: "Shaped, detailed and oiled. Sharp lines, soft finish.",
  },
  {
    name: "Hot Towel Straight-Razor Shave",
    price: "$50",
    desc: "The full ritual — hot towels, lather, traditional blade.",
  },
  {
    name: "Cut + Beard",
    price: "$60",
    desc: "The complete reset. Signature cut paired with a beard detail.",
  },
  {
    name: "The Kid's Cut",
    price: "$25",
    desc: "Patient, no-fuss cuts for the under-12 crowd.",
  },
  {
    name: "Buzz",
    price: "$20",
    desc: "One length, all over. In and out, dialed in.",
  },
] as const;

export const barbers = [
  {
    name: "Marcus",
    specialty: "Fades & Line Work",
    blurb: "Twelve years on the clippers. If the edges aren't perfect, they aren't done.",
    img: "https://images.unsplash.com/photo-1503443207922-dff7d543fd0e?w=600&q=80&auto=format&fit=crop",
  },
  {
    name: "Theo",
    specialty: "Classic Scissor Work & Shaves",
    blurb: "Old-school precision. Scissor-over-comb and a straight-razor shave worth the chair.",
    img: "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=600&q=80&auto=format&fit=crop",
  },
  {
    name: "Diego",
    specialty: "Textured Crops & Beard Sculpting",
    blurb: "Curls, texture and statement beards. Comes for the cut, stays for the conversation.",
    img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80&auto=format&fit=crop",
  },
  {
    name: "Sam",
    specialty: "Modern Styling & Kids",
    blurb: "A steady hand and an easy chair. Great with first-timers and the under-12 crowd.",
    img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&q=80&auto=format&fit=crop",
  },
] as const;

export const gallery = [
  { src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=80&auto=format&fit=crop", alt: "Barber giving a precise fade to a seated client" },
  { src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80&auto=format&fit=crop", alt: "Fresh tapered haircut, side profile" },
  { src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80&auto=format&fit=crop", alt: "Barber tools laid out — clippers, scissors and combs" },
  { src: "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=800&q=80&auto=format&fit=crop", alt: "Straight-razor neckline detail" },
  { src: "https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?w=800&q=80&auto=format&fit=crop", alt: "Client in barber chair mid-cut" },
  { src: "https://images.unsplash.com/photo-1599387737838-5d2f78c52afd?w=800&q=80&auto=format&fit=crop", alt: "Warm interior of the barbershop with vintage chairs" },
  { src: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=800&q=80&auto=format&fit=crop", alt: "Beard trim and line-up in progress" },
  { src: "https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=800&q=80&auto=format&fit=crop", alt: "Finished cut from the back, sharp fade" },
] as const;

export const reviews = [
  {
    quote:
      "Best fade I've had in Denver, full stop. Marcus took his time, got the shape exactly right, and the hot-towel finish is unreal.",
    name: "Dave R.",
    place: "Five Points",
  },
  {
    quote:
      "The straight-razor shave is a whole experience. I came in on a whim and now I'm a standing-appointment regular.",
    name: "Anthony G.",
    place: "RiNo",
  },
  {
    quote:
      "Took my son for his first real haircut. Sam was patient and kind, and the cut was perfect. We'll be back monthly.",
    name: "Priya M.",
    place: "Cole",
  },
] as const;

export const hours = [
  { day: "Tuesday – Friday", time: "10:00 AM – 7:00 PM" },
  { day: "Saturday", time: "9:00 AM – 6:00 PM" },
  { day: "Sunday – Monday", time: "Closed" },
] as const;
