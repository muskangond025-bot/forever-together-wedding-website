import type { Metadata } from "next";
import {
  Amiri,
  Cinzel,
  Cormorant_Garamond,
  Great_Vibes,
  Parisienne,
  Pinyon_Script,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Agentation } from "agentation";
import "./globals.css";
import { wedding } from "@/data/wedding";

/**
 * Tall royal uppercase serif for dates, host headers, VENUE & R.S.V.P.
 */
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

/**
 * High-contrast flowing copperplate calligraphy for "Wedding Ceremony" & couple names.
 */
const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pinyon",
  display: "swap",
});

/**
 * Secondary brush calligraphy for "Save the Date" & delicate flourishes.
 */
const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

/**
 * Classic editorial serif for invocation lines, quotes & body details.
 */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

/**
 * Optional decorative Arabic/Urdu calligraphy font for invocation lines.
 */
const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

/**
 * Romantic cursive font matching the scroll-to-ride storybook signboards.
 */
const parisienne = Parisienne({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-parisienne",
  display: "swap",
});

/**
 * Clean sans-serif font for accessible form controls & small UI labels.
 */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${wedding.brandName} — ${wedding.couple.first} & ${wedding.couple.second}`,
  description: `You are warmly invited to celebrate the wedding ceremony of ${wedding.couple.first} and ${wedding.couple.second} on ${wedding.dateDisplay} at ${wedding.locationShort}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${pinyonScript.variable} ${greatVibes.variable} ${parisienne.variable} ${cormorant.variable} ${amiri.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen bg-parchment text-ink antialiased selection:bg-crimson/15 selection:text-crimson">
        {children}
        {process.env.NODE_ENV === "development" && (
          <Agentation endpoint="http://localhost:4747" />
        )}
      </body>
    </html>
  );
}
