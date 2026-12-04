import { useRef, useState, type MouseEvent } from "react";
import { ArrowUp, Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import githubLogo from "@/assets/logos/github.svg";
import instagramLogo from "@/assets/logos/instagram.svg";
import linkedinLogo from "@/assets/logos/linkedin.svg";
import { siteConfig } from "@/config/siteConfig";
import { socialLinks } from "@/data/socialLinks";
import { scrollToTarget } from "@/hooks/useLenis";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const logos = {
  instagram: instagramLogo,
  linkedin: linkedinLogo,
  github: githubLogo,
};

const footerSocialOrder: Array<"github" | "linkedin" | "instagram"> = [
  "github",
  "linkedin",
  "instagram",
];

const ease = [0.16, 1, 0.3, 1] as const;

const HEART_PATH =
  "M12 20.6C12 20.6 3.5 15.1 3.5 8.8C3.5 5.8 5.8 3.6 8.5 3.6C10.2 3.6 11.4 4.5 12 5.7C12.6 4.5 13.8 3.6 15.5 3.6C18.2 3.6 20.5 5.8 20.5 8.8C20.5 15.1 12 20.6 12 20.6Z";

export function Footer() {
  const year = new Date().getFullYear();
  const { ref, inView } = useInView<HTMLElement>({ once: true, threshold: 0.15 });
  const reduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [pulses, setPulses] = useState<number[]>([]);
  const [hovered, setHovered] = useState(false);
  const [spot, setSpot] = useState({ x: 12, y: 12 });
  const heartRef = useRef<HTMLButtonElement>(null);

  const orderedSocials = footerSocialOrder
    .map((id) => socialLinks.find((link) => link.id === id))
    .filter((link): link is NonNullable<typeof link> => Boolean(link));

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(siteConfig.email);
      } else {
        const input = document.createElement("textarea");
        input.value = siteConfig.email;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard access denied
    }
  };

  const handleHeartMove = (event: MouseEvent<HTMLButtonElement>) => {
    const node = heartRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 24;
    const y = ((event.clientY - rect.top) / rect.height) * 24;
    setSpot({ x, y });
  };

  const triggerHeart = () => {
    const id = Date.now() + Math.random();
    setPulses((prev) => [...prev.slice(-4), id]);
    window.setTimeout(() => {
      setPulses((prev) => prev.filter((item) => item !== id));
    }, 950);
  };

  return (
    <footer
      ref={ref}
      className="relative border-t border-line bg-bg px-5 pb-8 pt-20 md:px-10 md:pb-10 md:pt-28"
    >
      <div className="mx-auto w-full max-w-[90rem]">
        {/* Heading + aligned hollow red LED heart on right side (mobile & desktop) */}
        <div className="flex items-center justify-between gap-4 sm:gap-8 md:justify-start md:gap-16 lg:gap-24">
          <h2 className="font-display text-[clamp(2.85rem,10vw,8.6rem)] font-bold leading-[0.88] tracking-[-0.045em] text-fg">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={reduced ? false : { y: "105%", opacity: 0 }}
                animate={inView || reduced ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.85, ease }}
              >
                Let's work
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={reduced ? false : { y: "105%", opacity: 0 }}
                animate={inView || reduced ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : 0.1, ease }}
              >
                together
              </motion.span>
            </span>
          </h2>

          {/* Interactive hollow red LED heart — glows strictly within the line */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.85 }}
            animate={inView || reduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
            transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : 0.2, ease }}
            className="relative flex shrink-0 items-center justify-center"
          >
            <motion.button
              ref={heartRef}
              type="button"
              onClick={triggerHeart}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onMouseMove={handleHeartMove}
              aria-label="Send appreciation"
              whileTap={reduced ? undefined : { scale: 0.94 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="relative flex h-24 w-24 items-center justify-center outline-none sm:h-36 sm:w-36 md:h-48 md:w-48 lg:h-60 lg:w-60"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
                <defs>
                  <radialGradient id="heart-spot-grad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="white" stopOpacity="1" />
                    <stop offset="55%" stopColor="white" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                  </radialGradient>

                  <mask id="heart-led-mask">
                    <rect x="-10" y="-10" width="44" height="44" fill="black" />
                    <circle cx={spot.x} cy={spot.y} r="7.5" fill="url(#heart-spot-grad)" />
                  </mask>
                </defs>

                {/* Unlit dim red tube outline */}
                <path
                  d={HEART_PATH}
                  stroke="rgba(239, 68, 68, 0.22)"
                  strokeWidth={1.1}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Idle LED on/off flicker strictly inside the line */}
                {!reduced ? (
                  <motion.g
                    animate={
                      hovered
                        ? { opacity: 0 }
                        : {
                            opacity: [0.08, 0.92, 0.1, 0.88, 0.08, 0.1, 0.8, 0.08, 0.08],
                          }
                    }
                    transition={
                      hovered
                        ? { duration: 0.2 }
                        : {
                            duration: 3.6,
                            repeat: Infinity,
                            times: [0, 0.06, 0.11, 0.17, 0.22, 0.55, 0.61, 0.68, 1],
                            ease: "linear",
                          }
                    }
                  >
                    <path
                      d={HEART_PATH}
                      stroke="#ef4444"
                      strokeWidth={1.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d={HEART_PATH}
                      stroke="#fca5a5"
                      strokeWidth={0.42}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.g>
                ) : null}

                {/* Hover-localized LED spotlight — lights ONLY the hovered part inside the line */}
                <motion.g
                  mask="url(#heart-led-mask)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hovered ? 1 : 0 }}
                  transition={{ duration: reduced ? 0 : 0.2 }}
                >
                  <path
                    d={HEART_PATH}
                    stroke="#ef4444"
                    strokeWidth={1.35}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={HEART_PATH}
                    stroke="#fecaca"
                    strokeWidth={0.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.g>
              </svg>

              {/* Hollow red heart pulse on click */}
              <AnimatePresence>
                {pulses.map((id) => (
                  <motion.svg
                    key={id}
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    initial={{ opacity: 0.9, scale: 0.96, y: 0 }}
                    animate={{ opacity: 0, scale: 1.28, y: -22 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease }}
                    className="pointer-events-none absolute inset-0 h-full w-full text-[#ef4444]"
                  >
                    <path
                      d={HEART_PATH}
                      stroke="currentColor"
                      strokeWidth={1.05}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                ))}
              </AnimatePresence>
            </motion.button>
          </motion.div>
        </div>

        {/* Email pill with copy-to-clipboard */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={inView || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : 0.22, ease }}
          className="mt-10 md:mt-12"
        >
          <motion.button
            type="button"
            onClick={copyEmail}
            aria-label={copied ? `Copied ${siteConfig.email}` : `Copy email ${siteConfig.email}`}
            whileHover={reduced ? undefined : { y: -2, scale: 1.015 }}
            whileTap={reduced ? undefined : { scale: 0.985 }}
            transition={{ duration: 0.25, ease }}
            className="group inline-flex items-center gap-3.5 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-left transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.07]"
          >
            <span className="font-mono text-xs tracking-wide text-fg/90 sm:text-sm">
              {siteConfig.email}
            </span>
            <span
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ${
                copied
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "text-muted group-hover:scale-110 group-hover:text-fg"
              }`}
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            </span>
          </motion.button>
          <span
            role="status"
            aria-live="polite"
            className={`ml-3 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-400 transition-opacity duration-300 ${
              copied ? "opacity-100" : "opacity-0"
            }`}
          >
            Copied
          </span>
        </motion.div>

        {/* Thin horizontal divider */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={inView || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : 0.32, ease }}
          className="mt-16 border-t border-line pt-7 md:mt-24 md:pt-8"
        >
          <div className="flex flex-col items-center justify-between gap-6 md:grid md:grid-cols-3">
            {/* Bottom-left: Copyright */}
            <p className="order-3 font-mono text-xs text-muted md:order-1 md:justify-self-start">
              © {year} {siteConfig.name}
            </p>

            {/* Center: Social media icons (GitHub, LinkedIn, Instagram) */}
            <div className="order-1 flex items-center justify-center gap-3 md:order-2 md:justify-self-center">
              {orderedSocials.map((link) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                  whileHover={reduced ? undefined : { y: -2, scale: 1.07 }}
                  whileTap={reduced ? undefined : { scale: 0.95 }}
                  transition={{ duration: 0.2, ease }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] transition-colors duration-300 hover:border-white/40 hover:bg-white/10"
                >
                  <img src={logos[link.id]} alt="" className="h-4 w-4" />
                </motion.a>
              ))}
            </div>

            {/* Bottom-right: Back to top */}
            <motion.button
              type="button"
              aria-label="Back to top"
              onClick={() => scrollToTarget(0)}
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.2, ease }}
              className="group order-2 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-4 py-2 font-mono text-xs text-fg/90 transition-colors duration-300 hover:border-white/40 hover:bg-white/10 md:order-3 md:justify-self-end"
            >
              <span>Back to top</span>
              <ArrowUp
                size={13}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
