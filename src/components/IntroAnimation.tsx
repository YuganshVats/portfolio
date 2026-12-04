import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { getLenis } from "@/hooks/useLenis";

export function IntroAnimation() {
  const root = useRef<HTMLDivElement>(null);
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
    const release = () => {
      delete document.documentElement.dataset.intro;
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
      release();
      finish();
      return;
    }

    let revert = () => {};
    let cancelled = false;

    void import("gsap").then(({ default: gsap }) => {
      if (cancelled || !root.current || !title.current || !counter.current || !bar.current) return;
      const countNode = counter.current;
      const barNode = bar.current;
      const ctx = gsap.context(() => {
        const timeline = gsap.timeline({ onComplete: finish });
        const state = { value: 0 };
        timeline.to(state, {
          value: 100,
          duration: 1.55,
          ease: "none",
          onUpdate: () => {
            const next = Math.round(state.value);
            countNode.textContent = String(next).padStart(3, "0");
            barNode.style.transform = `scaleX(${next / 100})`;
          },
        });
        timeline.fromTo(
          title.current,
          { xPercent: -18, letterSpacing: "0.28em", filter: "blur(8px)" },
          {
            xPercent: 0,
            letterSpacing: "-0.045em",
            filter: "blur(0px)",
            duration: 1.7,
            ease: "power4.inOut",
          },
          0,
        );
        timeline.to(root.current, { yPercent: -100, duration: 0.75, ease: "power4.inOut" }, "+=0.12");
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
      className="fixed inset-0 z-[75] flex items-center bg-bg text-fg"
      role="dialog"
      aria-label="Introduction"
    >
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
      <h2
        ref={title}
        className="px-5 font-display text-[12vw] font-semibold leading-[0.85] tracking-[-0.045em] md:px-10"
      >
        {siteConfig.name.toUpperCase()}
      </h2>
      <button
        type="button"
        className="absolute right-5 top-5 rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] hover:bg-fg hover:text-bg"
        onClick={() => {
          sessionStorage.setItem(siteConfig.intro.storageKey, "1");
          delete document.documentElement.dataset.intro;
          getLenis()?.start();
          setVisible(false);
        }}
      >
        Skip
      </button>
    </div>
  );
}
