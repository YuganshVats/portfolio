import { ArrowUp } from "lucide-react";
import { useEffect, useRef } from "react";
import githubLogo from "@/assets/logos/github.svg";
import instagramLogo from "@/assets/logos/instagram.svg";
import linkedinLogo from "@/assets/logos/linkedin.svg";
import { siteConfig } from "@/config/siteConfig";
import { socialLinks } from "@/data/socialLinks";
import { scrollToTarget, useLenisReady } from "@/hooks/useLenis";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const logos = {
  instagram: instagramLogo,
  linkedin: linkedinLogo,
  github: githubLogo,
};

export function Footer() {
  const year = new Date().getFullYear();
  const { ref, inView } = useInView<HTMLParagraphElement>({ once: true, threshold: 0.8 });
  const line = useRef<HTMLSpanElement>(null);
  const ready = useLenisReady();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!ready || reduced || !inView || !line.current) return;
    const node = line.current;
    let revert = () => {};
    let cancelled = false;
    void import("gsap").then(({ default: gsap }) => {
      if (cancelled) return;
      const tween = gsap.fromTo(node, { opacity: 0.25 }, { opacity: 1, duration: 1.4, ease: "power2.out" });
      revert = () => tween.kill();
    });
    return () => {
      cancelled = true;
      revert();
    };
  }, [inView, ready, reduced]);

  return (
    <footer className="border-t border-line px-5 py-16 md:px-10">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-4xl tracking-[-0.04em] md:text-6xl">{siteConfig.name.toUpperCase()}</p>
          <p className="mt-3 text-sm text-muted">Designed & Built with creativity.</p>
        </div>
        <div className="flex items-center gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={link.label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line hover:bg-white/10"
            >
              <img src={logos[link.id]} alt="" className="h-5 w-5" />
            </a>
          ))}
          <button
            type="button"
            aria-label="Back to top"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line hover:bg-fg hover:text-bg"
            onClick={() => scrollToTarget(0)}
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
      <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>© {year} {siteConfig.name}</p>
        <p ref={ref}>
          <span ref={line}>Thanks for scrolling. See you around!</span>
        </p>
      </div>
    </footer>
  );
}
