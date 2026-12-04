import { useState } from "react";
import { ArrowUp, Check, Copy } from "lucide-react";
import { motion } from "motion/react";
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

export function Footer() {
  const year = new Date().getFullYear();
  const { ref, inView } = useInView<HTMLElement>({ once: true, threshold: 0.15 });
  const reduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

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

  return (
    <footer
      ref={ref}
      className="relative border-t border-line bg-bg px-5 pb-8 pt-20 md:px-10 md:pb-10 md:pt-28"
    >
      <div className="mx-auto w-full max-w-[90rem]">
        {/* Oversized two-line display heading */}
        <h2 className="font-display text-[clamp(3.3rem,11vw,9.2rem)] font-bold leading-[0.88] tracking-[-0.045em] text-fg">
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
          className="mt-20 border-t border-line pt-7 md:mt-28 md:pt-8"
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
