interface FloralDividerProps {
  /** Use subtle light styling over dark backgrounds */
  tone?: "gold" | "light";
  className?: string;
}

/**
 * Reusable botanical hairline divider inspired by letterpress wedding stationery.
 */
export function FloralDivider({
  tone = "gold",
  className = "",
}: FloralDividerProps) {
  const lineColor =
    tone === "light" ? "bg-ivory/45" : "bg-gold/45";
  const iconColor =
    tone === "light" ? "text-ivory/80" : "text-gold";

  return (
    <div
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-12 sm:w-20 ${lineColor}`} />
      <svg
        width="28"
        height="16"
        viewBox="0 0 28 16"
        fill="none"
        className={`shrink-0 ${iconColor}`}
      >
        <path
          d="M14 2C15.5 5 15.5 11 14 14C12.5 11 12.5 5 14 2Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M14 11C11 9.5 6.5 9.5 3 11C6 7.5 10.5 7 14 11Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M14 11C17 9.5 21.5 9.5 25 11C22 7.5 17.5 7 14 11Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
      </svg>
      <span className={`h-px w-12 sm:w-20 ${lineColor}`} />
    </div>
  );
}
