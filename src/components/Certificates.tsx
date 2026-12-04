import { useEffect, useState, type MouseEvent } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { certificates, type CertificateItem } from "@/data/certificates";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ease = [0.16, 1, 0.3, 1] as const;

export function Certificates() {
  const { ref, inView } = useInView<HTMLElement>({ once: true, threshold: 0.14 });
  const reduced = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const [hovered, setHovered] = useState<CertificateItem | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const cursorX = useMotionValue(-999);
  const cursorY = useMotionValue(-999);
  const smoothX = useSpring(cursorX, { stiffness: 280, damping: 28, mass: 0.45 });
  const smoothY = useSpring(cursorY, { stiffness: 280, damping: 28, mass: 0.45 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!canHover) return;
    const previewWidth = 460;
    const previewHeight = 360;
    const offset = 24;
    const maxX = window.innerWidth - previewWidth - 16;
    const maxY = window.innerHeight - previewHeight - 16;
    cursorX.set(Math.min(maxX, Math.max(16, event.clientX + offset)));
    cursorY.set(Math.min(maxY, Math.max(16, event.clientY - previewHeight / 2)));
  };

  const visible = inView || reduced;

  return (
    <section
      id="certificates"
      ref={ref}
      className="relative border-t border-line px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto grid w-full max-w-[90rem] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Left column: Sticky section heading */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: reduced ? 0 : 0.8, ease }}
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            04 / Certificates
          </p>
          <h2 className="mt-3 font-display text-section font-medium leading-[0.9] tracking-[-0.045em] text-fg">
            CERTIFICATES
          </h2>
        </motion.div>

        {/* Right column: Vertical list with thin horizontal dividers */}
        <div
          className="border-t border-line"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHovered(null)}
        >
          {certificates.map((cert, index) => {
            const isExpanded = expandedId === cert.id;
            const isHovered = hovered?.id === cert.id;
            const active = isHovered || isExpanded;

            return (
              <motion.div
                key={cert.id}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{
                  duration: reduced ? 0 : 0.65,
                  delay: reduced ? 0 : 0.08 + index * 0.07,
                  ease,
                }}
                className="border-b border-line"
              >
                <button
                  type="button"
                  aria-expanded={!canHover ? isExpanded : undefined}
                  onMouseEnter={() => {
                    if (canHover) setHovered(cert);
                  }}
                  onFocus={() => {
                    if (canHover) setHovered(cert);
                  }}
                  onBlur={() => {
                    if (canHover) setHovered(null);
                  }}
                  onClick={() => {
                    if (!canHover) {
                      setExpandedId((prev) => (prev === cert.id ? null : cert.id));
                    }
                  }}
                  className={`group relative overflow-hidden flex w-full items-center justify-between gap-4 rounded-xl px-3 py-6 text-left outline-none transition-all duration-300 sm:px-4 sm:py-7 ${
                    active ? "bg-white" : "hover:bg-white/[0.03]"
                  }`}
                >
                  {/* Left-to-right white reveal on hover */}
                  <div
                    className={`absolute inset-0 bg-white origin-left transition-transform duration-500 ease-out pointer-events-none ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />

                  <span className="relative z-10 flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full bg-fg transition-all duration-300 ${
                        active ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      }`}
                    />
                    <span
                      className={`relative z-10 font-display text-xl tracking-tight transition-colors duration-300 sm:text-2xl md:text-[1.7rem] ${
                        active
                          ? "font-medium text-black"
                          : hovered
                            ? "text-fg/40"
                            : "text-fg/80 group-hover:text-black"
                      }`}
                    >
                      {cert.name}
                    </span>
                  </span>

                  <span className="inline-flex shrink-0 items-center text-muted transition-colors duration-300 group-hover:text-fg lg:hidden">
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""} ${
                        active ? "text-black" : "text-fg group-hover:text-black"
                      }`}
                    />
                  </span>
                </button>

                {/* Mobile / Touch expandable preview */}
                <AnimatePresence initial={false}>
                  {!canHover && isExpanded ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.38, ease }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6">
                        <div className="overflow-hidden rounded-2xl border border-line bg-card p-3">
                          <img
                            src={cert.image}
                            alt={cert.alt}
                            loading="lazy"
                            className="h-auto max-h-[420px] w-full rounded-xl object-contain"
                          />
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Desktop cursor-following certificate preview */}
      {canHover ? (
        <AnimatePresence>
          {hovered ? (
            <motion.div
              key="cert-hover-preview"
              aria-hidden="true"
              style={{ left: smoothX, top: smoothY }}
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
              transition={{ duration: reduced ? 0 : 0.24, ease }}
              className="pointer-events-none fixed z-40 w-[460px] overflow-hidden rounded-2xl border border-white/15 bg-card/95 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl"
            >
              <motion.img
                key={hovered.id}
                src={hovered.image}
                alt={hovered.alt}
                initial={reduced ? false : { opacity: 0.4, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reduced ? 0 : 0.22, ease }}
                className="h-auto max-h-[340px] w-full rounded-xl object-contain"
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      ) : null}
    </section>
  );
}
