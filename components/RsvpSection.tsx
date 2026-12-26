"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Heart, Sparkles } from "lucide-react";
import { wedding } from "@/data/wedding";
import { Reveal } from "./Reveal";

interface RsvpFormState {
  name: string;
  email: string;
  attending: "yes" | "no";
  guests: string;
  dietary: string;
  message: string;
}

const INITIAL_STATE: RsvpFormState = {
  name: "",
  email: "",
  attending: "yes",
  guests: "2",
  dietary: "",
  message: "",
};

/**
 * Full-Bleed Luxury Silk RSVP Suite
 * ---------------------------------------------------------------------------
 * Uses the uploaded crimson-rose, golden-lantern, pearl & birdcage silk
 * artwork as the full-screen section background with all RSVP content
 * centered cleanly in the middle over an open, airy letterpress layout.
 */
export function RsvpSection() {
  const [form, setForm] = useState<RsvpFormState>(INITIAL_STATE);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim()) {
      setError("Please enter your full name so we can reserve your seat.");
      return;
    }
    if (!form.email.trim() || !form.email.includes("@")) {
      setError("Please enter a valid email address for event updates.");
      return;
    }
    setError(null);
    setSubmitted(true);
  }

  function handleReset() {
    setForm(INITIAL_STATE);
    setError(null);
    setSubmitted(false);
  }

  return (
    <section
      id="rsvp"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden border-t border-gold-soft/80 bg-[#F6EBE0] px-5 py-24 sm:px-8 sm:py-28"
    >
      {/* Full-bleed background artwork spanning the entire RSVP section */}
      <Image
        src="/images/rsvp-bg-portrait.jpg"
        alt=""
        fill
        quality={95}
        sizes="100vw"
        aria-hidden="true"
        className="object-cover object-center"
      />

      {/* Soft seamless pearl-silk radial veil keeping flowers vivid & text razor-clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_56%_72%_at_50%_50%,rgba(255,249,242,0.82)_0%,rgba(255,246,238,0.52)_58%,rgba(255,242,232,0.12)_100%)]"
      />

      {/* Centered open letterpress RSVP suite floating right in the middle */}
      <Reveal className="relative z-10 mx-auto w-full max-w-xl text-center">
        <div className="border-y border-[#B98D49]/60 px-4 py-10 sm:px-10 sm:py-12">
          {/* Embossed crimson & gold wax-seal monogram overlapping top rule */}
          <div
            aria-hidden="true"
            className="mx-auto -mt-16 sm:-mt-[4.8rem] mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#F5DC9B]/85 text-[#FFF6E5] shadow-[0_10px_24px_-6px_rgba(110,14,24,0.65),inset_0_2px_4px_rgba(255,232,186,0.3)]"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, #A91E2A 0%, #760F18 58%, #47070D 100%)",
            }}
          >
            <span className="font-serif text-sm font-semibold tracking-[0.12em]">
              {wedding.couple.monogram}
            </span>
          </div>

          {/* Heading */}
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.34em] text-[#7A1019]">
            Kindly Reply
          </p>
          <h2 className="mt-2 font-script text-5xl sm:text-6xl font-normal leading-none text-[#341015]">
            Reserve Your Seat
          </h2>
          <p className="mt-3 font-serif italic text-base sm:text-lg text-[#4E332B]">
            Please respond by{" "}
            <span className="not-italic font-semibold text-[#7A1019]">
              {wedding.rsvpDeadline}
            </span>
          </p>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="rsvp-done"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="py-10 text-center"
              >
                <span
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#F5DC9B]/75 text-[#FFF6E5] shadow-[0_12px_28px_-8px_rgba(118,15,24,0.5)]"
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, #A91E2A 0%, #760F18 65%, #4A080E 100%)",
                  }}
                >
                  <Check className="h-7 w-7" aria-hidden="true" />
                </span>

                <h3 className="mt-6 font-script text-4xl sm:text-5xl text-[#760F18]">
                  {form.attending === "yes"
                    ? `We can’t wait, ${form.name.split(" ")[0]}!`
                    : `You’ll be missed, ${form.name.split(" ")[0]}`}
                </h3>

                <p className="mx-auto mt-3 max-w-md font-serif text-base sm:text-lg leading-relaxed text-[#472C25]">
                  {form.attending === "yes"
                    ? `Your response for ${form.guests} ${
                        Number(form.guests) === 1 ? "guest" : "guests"
                      } has been received. Event details will be sent to ${
                        form.email
                      }.`
                    : "Thank you for sending your warm wishes. You will be in our hearts on the day."}
                </p>

                <p className="mt-5 inline-flex items-center gap-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A1019]">
                  <Heart
                    className="h-3.5 w-3.5 fill-[#E8BEC2]"
                    aria-hidden="true"
                  />
                  <span>Demo mode — wire an API route to save replies</span>
                </p>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-full border border-[#C89B4D]/80 bg-[#FFF9F2]/75 px-6 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A1C22] transition-colors hover:border-[#760F18] hover:text-[#760F18]"
                  >
                    Send Another Response
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="rsvp-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="mt-9 space-y-7 text-center"
              >
                {/* Sleek antique-gold underline inputs */}
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block font-display text-[10px] font-bold uppercase tracking-[0.24em] text-[#5E2E26]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="Elena Rostova"
                      className="mt-1.5 w-full border-0 border-b border-[#A87A35]/80 bg-transparent px-0 py-2.5 text-center font-serif text-lg text-[#2C1115] placeholder:italic placeholder:text-[#7D5E55]/75 transition-colors focus:border-[#760F18] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-email"
                      className="block font-display text-[10px] font-bold uppercase tracking-[0.24em] text-[#5E2E26]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="rsvp-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder="elena@example.com"
                      className="mt-1.5 w-full border-0 border-b border-[#A87A35]/80 bg-transparent px-0 py-2.5 text-center font-serif text-lg text-[#2C1115] placeholder:italic placeholder:text-[#7D5E55]/75 transition-colors focus:border-[#760F18] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Attendance toggle pills */}
                <fieldset>
                  <legend className="mx-auto block font-display text-[10px] font-bold uppercase tracking-[0.24em] text-[#5E2E26]">
                    Will You Join Us?
                  </legend>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      { value: "yes" as const, label: "Joyfully Accepts" },
                      { value: "no" as const, label: "Regretfully Declines" },
                    ].map((option) => {
                      const active = form.attending === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setForm((p) => ({ ...p, attending: option.value }))
                          }
                          className={`cursor-pointer rounded-full border px-5 py-3 font-display text-[10.5px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 ${
                            active
                              ? "border-[#E6C174]/80 bg-gradient-to-r from-[#8E1520] via-[#700D16] to-[#8E1520] text-[#FFF6E5] shadow-[0_10px_22px_-8px_rgba(112,13,22,0.58)]"
                              : "border-[#B98D49]/70 bg-[#FFF9F2]/68 text-[#3E1B18] hover:border-[#8E1520]/70"
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Guest count & dietary preferences */}
                <AnimatePresence initial={false}>
                  {form.attending === "yes" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-7 pt-1 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="rsvp-guests"
                            className="block font-display text-[10px] font-bold uppercase tracking-[0.24em] text-[#5E2E26]"
                          >
                            Guests Attending
                          </label>
                          <select
                            id="rsvp-guests"
                            value={form.guests}
                            onChange={(e) =>
                              setForm((p) => ({ ...p, guests: e.target.value }))
                            }
                            className="mt-1.5 w-full cursor-pointer border-0 border-b border-[#A87A35]/80 bg-transparent px-0 py-2.5 text-center font-serif text-lg text-[#2C1115] transition-colors focus:border-[#760F18] focus:outline-none"
                          >
                            {[1, 2, 3, 4].map((count) => (
                              <option key={count} value={String(count)}>
                                {count} {count === 1 ? "Guest" : "Guests"}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="rsvp-dietary"
                            className="block font-display text-[10px] font-bold uppercase tracking-[0.24em] text-[#5E2E26]"
                          >
                            Dietary Notes
                          </label>
                          <input
                            id="rsvp-dietary"
                            type="text"
                            value={form.dietary}
                            onChange={(e) =>
                              setForm((p) => ({
                                ...p,
                                dietary: e.target.value,
                              }))
                            }
                            placeholder="Vegetarian, allergies..."
                            className="mt-1.5 w-full border-0 border-b border-[#A87A35]/80 bg-transparent px-0 py-2.5 text-center font-serif text-lg text-[#2C1115] placeholder:italic placeholder:text-[#7D5E55]/75 transition-colors focus:border-[#760F18] focus:outline-none"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Personal wish / song request */}
                <div>
                  <label
                    htmlFor="rsvp-message"
                    className="block font-display text-[10px] font-bold uppercase tracking-[0.24em] text-[#5E2E26]"
                  >
                    A Wish for the Couple
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={2}
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder="Share a blessing, memory, or song request..."
                    className="mt-1.5 w-full resize-none border-0 border-b border-[#A87A35]/80 bg-transparent px-0 py-2 text-center font-serif text-lg text-[#2C1115] placeholder:italic placeholder:text-[#7D5E55]/75 transition-colors focus:border-[#760F18] focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-full bg-[#8E1520]/14 px-4 py-2 text-center font-serif italic text-sm font-medium text-[#760F18]"
                  >
                    {error}
                  </p>
                )}

                {/* Eye-catching brushed-gold submit CTA */}
                <div className="pt-3 text-center">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="group relative inline-flex w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#FFF1C7]/85 px-10 py-3.5 font-display text-[11px] font-bold uppercase tracking-[0.26em] text-[#2B060A] ring-1 ring-[#D9AC5B]/60 ring-offset-2 ring-offset-[#F9EFE5] transition-shadow duration-300 hover:shadow-[0_14px_34px_-8px_rgba(201,157,78,0.72)] sm:w-auto"
                    style={{
                      background:
                        "linear-gradient(135deg, #FCE7B2 0%, #D9AC5B 45%, #B88635 78%, #E6C174 100%)",
                      boxShadow:
                        "0 10px 26px -8px rgba(184,134,53,0.52), inset 0 1px 0 rgba(255,252,240,0.85)",
                    }}
                  >
                    <motion.span
                      aria-hidden="true"
                      initial={{ x: "-130%" }}
                      animate={{ x: "230%" }}
                      transition={{
                        duration: 1.35,
                        repeat: Infinity,
                        repeatDelay: 3,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-y-0 w-12 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                    />
                    <Sparkles
                      className="relative z-10 h-4 w-4 text-[#5C0D14]"
                      aria-hidden="true"
                    />
                    <span className="relative z-10">Seal &amp; Send RSVP</span>
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}
