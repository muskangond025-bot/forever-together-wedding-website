import { CoupleStory } from "@/components/CoupleStory";
import { DetailsSection } from "@/components/DetailsSection";
import { EventDetails } from "@/components/EventDetails";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { RsvpSection } from "@/components/RsvpSection";

/**
 * Main Wedding Invitation Page
 * Assembles every reusable section in reading order. To customize text, dates,
 * events, or photos, edit `data/wedding.ts`.
 */
export default function HomePage() {
  return (
    <>
      <main>
        <HeroSection />
        <CoupleStory />
        <EventDetails />
        <GallerySection />
        <DetailsSection />
        <RsvpSection />
      </main>
      <Footer />
    </>
  );
}
