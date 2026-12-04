import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { getLenis } from "@/hooks/useLenis";

export function IntroAnimation() {
  const root = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const key = siteConfig.intro.storageKey;
    if (siteConfig.intro.oncePerSession && sessionStorage.getItem(key) === "1") {
      setVisible(false);
      return;
    }

    document.documentElement.dataset.intro = "1";
    const heroName = document.querySelector<HTMLElement>("[data-hero-name]");

    const release = () => {
      delete document.documentElement.dataset.intro;
      if (heroName) {
        heroName.style.opacity = "";
      }
      getLenis()?.start();
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      sessionStorage.setItem(key, "1");
      release();
      setVisible(false);
    };

    if (reduced) {
      finish();
      return;
    }

    if (heroName) {
      heroName.style.opacity = "0";
    }

    let revert = () => { };
    let cancelled = false;

    void import("gsap").then(({ default: gsap }) => {
      if (cancelled || !root.current || !backdrop.current || !title.current || !counter.current || !bar.current) {
        return;
      }

      const countNode = counter.current;
      const barNode = bar.current;
      const titleNode = title.current;
      const backdropNode = backdrop.current;

      const ctx = gsap.context(() => {
        const timeline = gsap.timeline({ onComplete: finish });
        const state = { value: 0 };

        // 1. Reveal centered "YUGANSH VATS" smoothly without clipping or flash
        timeline.fromTo(
          titleNode,
          { opacity: 0, y: 24, letterSpacing: "0.14em", filter: "blur(8px)" },
          {
            opacity: 1,
            y: 0,
            letterSpacing: "-0.04em",
            filter: "blur(0px)",
            duration: 1.05,
            ease: "power3.out",
          },
          0,
        );

        // 2. Progress counter & bar
        timeline.to(
          state,
          {
            value: 100,
            duration: 1.25,
            ease: "power2.inOut",
            onUpdate: () => {
              const next = Math.round(state.value);
              countNode.textContent = String(next).padStart(3, "0");
              barNode.style.transform = `scaleX(${next / 100})`;
            },
          },
          0,
        );

        // 3. Morph/transition name from intro into Hero's [data-hero-name]
        timeline.add(() => {
          if (!heroName) return;
          const from = titleNode.getBoundingClientRect();
          const to = heroName.getBoundingClientRect();
          if (from.width < 2 || to.width < 2) return;

          const fromCx = from.left + from.width / 2;
          const fromCy = from.top + from.height / 2;
          const toCx = to.left + to.width / 2;
          const toCy = to.top + to.height / 2;
          const scale = Math.max(0.25, Math.min(1.2, to.height / from.height));

          gsap.to(titleNode, {
            x: toCx - fromCx,
            y: toCy - fromCy,
            scale,
            opacity: 0,
            duration: 0.72,
            ease: "power4.inOut",
          });
          gsap.to(heroName, {
            opacity: 1,
            duration: 0.45,
            delay: 0.38,
            ease: "power2.out",
          });
        }, "+=0.08");

        // Fade out intro chrome & backdrop in sync
        timeline.to(
          [countNode, barNode.parentElement, root.current?.querySelector("[data-intro-chrome]")].filter(Boolean),
          {
            opacity: 0,
            duration: 0.35,
            ease: "power2.out",
          },
          "<",
        );

        timeline.to(
          backdropNode,
          {
            opacity: 0,
            duration: 0.65,
            ease: "power3.inOut",
          },
          "<+=0.05",
        );

        // Ensure timeline waits for morph completion
        timeline.to({}, { duration: 0.75 });
      }, root);

      revert = () => ctx.revert();
    });

    const safety = window.setTimeout(finish, 4200);
    return () => {
      cancelled = true;
      window.clearTimeout(safety);
      revert();
      release();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[75] flex items-center justify-center text-fg"
      role="dialog"
      aria-label="Introduction"
    >
      <div ref={backdrop} className="absolute inset-0 bg-bg" />

      <div data-intro-chrome className="pointer-events-none absolute inset-0">
        <p className="absolute left-5 top-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted md:left-10">
          Portfolio
        </p>
        <span
          ref={counter}
          className="absolute bottom-6 right-5 font-mono text-xs tracking-[0.18em] md:right-10"
        >
          000
        </span>
        <span className="absolute bottom-0 left-0 h-px w-full bg-line">
          <span ref={bar} className="block h-full w-full origin-left scale-x-0 bg-fg" />
        </span>
      </div>

      <h2
        ref={title}
        style={{ opacity: 0 }}
        className="relative z-10 px-5 text-center font-display text-[clamp(2.4rem,9vw,6.8rem)] font-medium leading-[0.9] tracking-[-0.04em] md:px-10"
      >
        {siteConfig.name}
      </h2>

      <button
        type="button"
        className="absolute right-5 top-5 z-20 rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors hover:bg-fg hover:text-bg"
        onClick={() => {
          sessionStorage.setItem(siteConfig.intro.storageKey, "1");
          delete document.documentElement.dataset.intro;
          const heroName = document.querySelector<HTMLElement>("[data-hero-name]");
          if (heroName) heroName.style.opacity = "";
          getLenis()?.start();
          setVisible(false);
        }}
      >
        Skip
      </button>
    </div>
  );
}
