import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = {
  text: string;
  active: boolean;
  accentColor?: string;
  gradientClassName?: string;
  showUnderline?: boolean;
  className?: string;
};

export function HandwrittenHeading({
  text,
  active,
  accentColor = "#ffffff",
  gradientClassName = "",
  showUnderline = true,
  className = "",
}: Props) {
  const reduced = useReducedMotion();
  const hasGradient = Boolean(gradientClassName);

  if (reduced) {
    return (
      <h3
        className={`px-6 py-2 font-script leading-[1.15] tracking-normal ${
          hasGradient ? gradientClassName : "text-fg"
        } ${className}`}
        style={{ fontSize: "clamp(4.5rem, 11vw, 8.75rem)" }}
      >
        {text}
      </h3>
    );
  }

  return (
    <div className="relative inline-flex flex-col items-center overflow-visible px-6 py-2">
      <div className="relative inline-flex items-center overflow-visible">
        <motion.h3
          aria-label={text}
          initial={{ opacity: 0, clipPath: "inset(-24px 100% -24px -24px)" }}
          animate={
            active
              ? { opacity: 1, clipPath: "inset(-24px -24px -24px -24px)" }
              : { opacity: 0, clipPath: "inset(-24px 100% -24px -24px)" }
          }
          transition={{
            clipPath: { duration: 1.05, delay: 0.14, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.25, delay: 0.12 },
          }}
          className={`px-3 font-script leading-[1.15] tracking-normal ${
            hasGradient ? gradientClassName : "text-fg"
          } ${className}`}
          style={{ fontSize: "clamp(4.5rem, 11vw, 8.75rem)" }}
        >
          {text}
        </motion.h3>

        {/* Subtle drawing cursor */}
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scaleY: 0.4 }}
          animate={
            active
              ? {
                  opacity: [0, 1, 1, 0],
                  scaleY: [0.6, 1, 1, 0.5],
                }
              : { opacity: 0 }
          }
          transition={{
            duration: 1.15,
            times: [0, 0.08, 0.88, 1],
            delay: 0.12,
          }}
          className="ml-1 inline-block h-[0.68em] w-[2.5px] self-center rounded-full"
          style={{ backgroundColor: accentColor, fontSize: "clamp(4.5rem, 11vw, 8.75rem)" }}
        />
      </div>

      {/* Handwritten SVG stroke underline */}
      {showUnderline ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 240 16"
          fill="none"
          className="mx-auto mt-0.5 h-4 w-full max-w-[260px] overflow-visible"
        >
          <motion.path
            d="M 4 10 Q 72 2, 138 9 T 236 6"
            stroke={accentColor}
            strokeOpacity={0.65}
            strokeWidth={2}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={active ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={{
              pathLength: { duration: 0.65, delay: 0.75, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.2, delay: 0.75 },
            }}
          />
        </svg>
      ) : null}
    </div>
  );
}
