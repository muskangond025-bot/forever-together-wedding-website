/**
 * ---------------------------------------------------------------------------
 * Single Source of Truth for Your Wedding Website
 * ---------------------------------------------------------------------------
 * Edit the values in this file to personalize names, dates, events, story
 * milestones, dress code, photos, and contact info without touching components.
 */

export interface StoryMilestone {
  year: string;
  title: string;
  description: string;
}

export interface RideStop {
  id: string;
  kind: "opening" | "event" | "closing";
  title: string;
  date?: string;
  time?: string;
  venue?: string;
  note?: string;
  pinColor: string;
  calendarUrl?: string;
}

export interface WeddingEvent {
  id: string;
  time: string;
  title: string;
  venue: string;
  address: string;
  description: string;
  attire: string;
  mapUrl: string;
}

export type PlateVariant =
  | "couple"
  | "bouquet"
  | "table"
  | "cake"
  | "courtyard";

export interface PreWeddingFrame {
  id: string;
  frameSrc: string;
  photoSrc: string;
  alt: string;
  caption: string;
  /** Exact inner transparent window box inside the frame PNG */
  window: { left: string; top: string; width: string; height: string };
}

export interface GalleryPhoto {
  id: string;
  /**
   * Optional real photo path inside `public/images/` (for example "/images/bouquet.jpg").
   * When omitted, a bespoke watercolor botanical plate is rendered automatically.
   */
  src?: string;
  plate: PlateVariant;
  alt: string;
  caption: string;
  category: string;
}

export const wedding = {
  brandName: "Forever Together",
  couple: {
    first: "Clara",
    second: "Julian",
    monogram: "C & J",
    fullNames: "Clara Bennett & Julian Mercer",
  },
  // Royal invitation card copy (edit these lines to personalize the hero card)
  card: {
    // Optional Arabic/Urdu calligraphy line shown at the very top when provided
    arabicLine: "",
    blessing: "With The Grace Of Love, Joy & Eternal Togetherness",
    subBlessing: "And We Created Hearts Made To Meet",
    hosts: "MR. & MRS. BENNETT",
    requestLine: "REQUEST THE PLEASURE OF YOUR COMPANY AT THE",
    eventTitle: "Wedding Ceremony",
    connector: "OF THEIR BELOVED DAUGHTER",
    dayLabel: "SATURDAY,",
    dateUpper: "19 JUNE 2027",
    monthUpper: "JUNE 2027",
    highlightDay: 19,
    // 0 = Sunday ... 6 = Saturday (June 1, 2027 starts on Tuesday = 2)
    monthStartWeekday: 2,
    daysInMonth: 30,
    timeUpper: "AT 6:00 PM TO 10:00 PM",
    venueLines: [
      "VILLA AURELIA GARDENS",
      "BY MEADOWBROOK ESTATE",
      "NAPA VALLEY, CALIFORNIA",
    ],
    rsvpHosts: "MR. & MRS. MERCER",
    rsvpFooter: "& ALL FAMILY MEMBERS",
  },
  // ISO timestamp used by the live countdown timer (local time)
  dateIso: "2027-01-01T00:00:00",
  dateDisplay: "January 1, 2027",
  dayAndDate: "Friday, the First of January",
  year: "2027",
  locationShort: "Villa Aurelia Gardens, Napa Valley",
  invitationLine:
    "Together with their families, request the honor of your presence as they celebrate their love and begin a new chapter together.",
  quote: {
    text: "Whatever our souls are made of, his and mine are the same.",
    author: "Emily Brontë",
  },
  rsvpDeadline: "May 1, 2027",
  hashtag: "#ClaraAndJulianForever",
  contactEmail: "hello@forever-together.example",
  dressCode: {
    title: "Garden Formal",
    description:
      "Flowing midi or floor-length gowns, soft floral prints, linen or classic dark suits. Please kindly avoid white and ivory.",
    swatches: [
      { name: "Dusty Rose", hex: "#C8959B" },
      { name: "Sage Leaf", hex: "#8FA08B" },
      { name: "Champagne", hex: "#D9C5A3" },
      { name: "Warm Taupe", hex: "#B0A299" },
    ],
  },
  story: [
    {
      year: "2021",
      title: "A Rainy Afternoon in a Bookshop",
      description:
        "What began as sheltering from an unexpected autumn downpour turned into three hours of coffee, shared favorites, and a promise to meet again the very next weekend.",
    },
    {
      year: "2023",
      title: "Our First Home Together",
      description:
        "Armed with mismatched mugs, too many trailing plants, and a weekend full of laughter, we turned a sunlit little apartment into our favorite place in the world.",
    },
    {
      year: "2025",
      title: "Under the Rose Conservatory",
      description:
        "As golden hour spilled through the glass arches of our favorite botanical garden, Julian knelt with a heirloom ring and asked a question that was always going to be yes.",
    },
    {
      year: "2027",
      title: "Forever Begins",
      description:
        "We cannot wait to stand beneath the garden arbor surrounded by the people who shaped our story, sharing vows, music, and a long summer evening under the stars.",
    },
  ] satisfies StoryMilestone[],
  rideStops: [
    {
      id: "opening",
      kind: "opening",
      title: "Clara & Julian",
      date: "are getting married",
      time: "SCROLL TO RIDE ALONG",
      pinColor: "#c8503f",
    },
    {
      id: "welcome",
      kind: "event",
      title: "Haldi & Sun",
      date: "Friday, 18 June 2027",
      time: "10:00 AM ONWARDS",
      venue: "Villa Aurelia Courtyard, Napa Valley",
      note: "Dress code: marigold & sunshine yellow",
      pinColor: "#e4a836",
    },
    {
      id: "mehendi",
      kind: "event",
      title: "Mehendi",
      date: "Friday, 18 June 2027",
      time: "4:00 PM ONWARDS",
      venue: "The Olive Terrace, Napa Valley",
      note: "Dress code: botanical green & pastels",
      pinColor: "#6fa062",
    },
    {
      id: "sangeet",
      kind: "event",
      title: "Sangeet",
      date: "Saturday, 19 June 2027",
      time: "1:00 PM ONWARDS",
      venue: "The Glass Conservatory, Napa Valley",
      note: "Dress code: festive shimmer & blush",
      pinColor: "#d86773",
    },
    {
      id: "wedding",
      kind: "event",
      title: "Wedding",
      date: "Saturday, 19 June 2027",
      time: "4:00 PM · VOWS AT 5:00 PM",
      venue: "The Walled Rose Garden, Napa Valley",
      note: "Dress code: garden formal",
      pinColor: "#c8503f",
    },
    {
      id: "reception",
      kind: "event",
      title: "Reception",
      date: "Sunday, 20 June 2027",
      time: "7:30 PM ONWARDS",
      venue: "The Stone Pavilion, Napa Valley",
      note: "Dress code: evening cocktail",
      pinColor: "#caa056",
    },
    {
      id: "closing",
      kind: "closing",
      title: "Clara & Julian",
      date: "Saturday, 19 June 2027",
      time: "NAPA VALLEY, CALIFORNIA",
      venue: "We can’t wait to celebrate with you",
      pinColor: "#c8503f",
      calendarUrl:
        "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Clara+%26+Julian+Wedding+Ceremony&dates=20270619T160000/20270619T220000&location=Villa+Aurelia+Gardens,+Napa+Valley,+CA",
    },
  ] satisfies RideStop[],
  events: [
    {
      id: "ceremony",
      time: "4:00 PM",
      title: "The Ceremony",
      venue: "The Walled Rose Garden",
      address: "1420 Meadowbrook Lane, Napa Valley, CA",
      description:
        "Join us among the blooming peonies and olive trees as we exchange our vows. Seating opens at 3:30 PM with chilled botanical lemonade.",
      attire: "Garden Formal",
      mapUrl: "https://maps.google.com/?q=Napa+Valley+CA",
    },
    {
      id: "cocktails",
      time: "5:00 PM",
      title: "Cocktail Hour",
      venue: "The Sunlit Terrace",
      address: "South Courtyard, Villa Aurelia Gardens",
      description:
        "Toast to the newlyweds with artisanal sparkling wine, seasonal garden canapés, and live acoustic string quartet music.",
      attire: "Garden Formal",
      mapUrl: "https://maps.google.com/?q=Napa+Valley+CA",
    },
    {
      id: "reception",
      time: "6:30 PM",
      title: "Dinner & Dancing",
      venue: "The Stone Pavilion",
      address: "East Arbor, Villa Aurelia Gardens",
      description:
        "A candlelit farm-to-table dinner under twinkling fairy lights, heartfelt toasts, wedding cake, and dancing late into the summer night.",
      attire: "Evening & Dancing Shoes",
      mapUrl: "https://maps.google.com/?q=Napa+Valley+CA",
    },
  ] satisfies WeddingEvent[],
  // Pre-wedding frames shown first over the countdown banner, then gracefully cleared.
  // Replace `photoSrc` with your real couple photos inside `public/images/` anytime!
  preWeddingFrames: [
    {
      id: "frame-crimson-silk",
      frameSrc: "/images/frame-1.png",
      photoSrc: "/images/gallery-bouquet.jpg",
      alt: "Pre-wedding moment framed in crimson silk and ivory roses",
      caption: "Our Beginning",
      window: { left: "22%", top: "20%", width: "55%", height: "60%" },
    },
    {
      id: "frame-red-roses",
      frameSrc: "/images/frame-3.png",
      photoSrc: "/images/gallery-table.jpg",
      alt: "Pre-wedding memory framed in lush red roses and baby's breath",
      caption: "Forever Together",
      window: { left: "23%", top: "25%", width: "58%", height: "50%" },
    },
    {
      id: "frame-pearl-heart",
      frameSrc: "/images/frame-2.png",
      photoSrc: "/images/gallery-courtyard.jpg",
      alt: "Pre-wedding memory framed in pearl, ruby gems, and a red rose",
      caption: "Counting the Days",
      window: { left: "19%", top: "23%", width: "65%", height: "58%" },
    },
  ] satisfies PreWeddingFrame[],
  gallery: [
    {
      id: "bouquet",
      src: "/images/gallery-bouquet.jpg",
      plate: "bouquet",
      alt: "Bridal bouquet of ivory peonies, blush garden roses, ranunculus, and eucalyptus tied with champagne silk ribbon",
      caption: "Peonies, blush roses & silk ribbons",
      category: "Florals",
    },
    {
      id: "table",
      src: "/images/gallery-table.jpg",
      plate: "table",
      alt: "Outdoor garden wedding reception table set with ivory linen, antique gold flatware, blush florals, and tapered candles",
      caption: "Golden hour table beneath the arbor",
      category: "Reception",
    },
    {
      id: "cake",
      src: "/images/gallery-cake.jpg",
      plate: "cake",
      alt: "Two-tier ivory buttercream wedding cake accented with blush garden roses and sage eucalyptus on a vintage stand",
      caption: "Buttercream, sage & garden blooms",
      category: "Details",
    },
    {
      id: "courtyard",
      src: "/images/gallery-courtyard.jpg",
      plate: "courtyard",
      alt: "Romantic twilight garden courtyard reception under warm twinkling string lights with stone arches and lanterns",
      caption: "Twilight dancing under fairy lights",
      category: "Evening",
    },
  ] satisfies GalleryPhoto[],
  notes: [
    {
      title: "Accommodations",
      detail:
        "We have reserved a guest block at The Meadowbrook Inn, ten minutes from the gardens. Mention 'Bennett–Mercer Wedding' when booking.",
    },
    {
      title: "Shuttles & Parking",
      detail:
        "Complimentary shuttles depart The Meadowbrook Inn at 3:15 PM and return every hour from 9:30 PM until midnight. Valet parking is also available.",
    },
    {
      title: "Unplugged Ceremony",
      detail:
        "We invite you to be fully present with us during the ceremony—please tuck phones and cameras away until we are pronounced married.",
    },
  ],
};
