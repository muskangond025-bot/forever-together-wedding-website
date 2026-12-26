import { FloralDivider } from "./FloralDivider";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  /** Small uppercase label above the main title */
  eyebrow: string;
  /** Editorial serif heading */
  title: string;
  /** Optional short introductory sentence */
  subtitle?: string;
  className?: string;
}

/**
 * Consistent, reusable section header used across every band of the invitation.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className = "",
}: SectionHeadingProps) {
  return (
    <Reveal className={`mx-auto max-w-2xl text-center ${className}`}>
      <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.3em] text-rose-deep">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-4xl sm:text-5xl md:text-[3.4rem] font-normal tracking-tight text-ink leading-[1.08]">
        {title}
      </h2>
      <FloralDivider className="mt-5" />
      {subtitle && (
        <p className="mt-5 text-sm sm:text-base leading-relaxed text-muted max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
