import { wedding } from "@/data/wedding";
import { ScrollCard } from "./ScrollCard";
import { SectionHeading } from "./SectionHeading";

/**
 * Wedding Day Schedule: three physical unrolling blue-and-pink-rose
 * parchment scroll cards triggered smoothly when scrolling into `#events`.
 */
export function EventDetails() {
  return (
    <section
      id="events"
      className="relative bg-ivory paper-texture py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="The Celebration"
          title="Wedding Day Schedule"
          subtitle={`${wedding.dayAndDate}, ${wedding.year} — ${wedding.locationShort}.`}
        />

        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-9 justify-items-center">
          {wedding.events.map((event, index) => (
            <ScrollCard key={event.id} event={event} delay={index * 0.22} />
          ))}
        </div>
      </div>
    </section>
  );
}
