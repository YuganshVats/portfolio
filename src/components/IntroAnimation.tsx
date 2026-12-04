import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { siteConfig } from "@/config/siteConfig";
import { getLenis } from "@/hooks/useLenis";

export function IntroAnimation() {
  const root = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const chrome = useRef<HTMLDivElement>(null);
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
      finish();
      return;
    }

    if (!root.current || !backdrop.current || !title.current || !counter.current || !bar.current) {
      finish();
      return;
    }

    const countNode = counter.current;
    const barNode = bar.current;
    const titleNode = title.current;
    const backdropNode = backdrop.current;
    const chromeNode = chrome.current;

    const timeline = gsap.timeline({ onComplete: finish });
    const state = { value: 0 };

    // 1. Smoothly enter "Yugansh Vats" from right to left
    timeline.fromTo(
      titleNode,
      { x: "32vw", opacity: 0, filter: "blur(6px)" },
      {
        x: "0vw",
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.95,
        ease: "power3.out",
      },
      0,
    );

    // 2. Progress counter & bottom line
    timeline.to(
      state,
      {
        value: 100,
        duration: 1.15,
        ease: "power2.inOut",
        onUpdate: () => {
          const next = Math.round(state.value);
          countNode.textContent = String(next).padStart(3, "0");
          barNode.style.transform = `scaleX(${next / 100})`;
        },
      },
      0,
    );

    // 3. Smoothly fade out intro title & chrome, then reveal the already-rendered Hero underneath
    timeline.to(
      titleNode,
      {
        opacity: 0,
        y: -16,
        duration: 0.45,
        ease: "power2.inOut",
      },
      "+=0.14",
    );

    if (chromeNode) {
      timeline.to(
        chromeNode,
        {
          opacity: 0,
          duration: 0.35,
          ease: "power2.out",
        },
        "<",
      );
    }

    timeline.to(
      backdropNode,
      {
        opacity: 0,
        duration: 0.55,
        ease: "power2.inOut",
      },
      "<+=0.08",
    );

    const safety = window.setTimeout(finish, 3600);
    return () => {
      window.clearTimeout(safety);
      timeline.kill();
      release();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[75] flex items-center justify-center overflow-hidden text-fg"
      role="dialog"
      aria-label="Introduction"
    >
      <div ref={backdrop} className="absolute inset-0 bg-bg" />

      <div ref={chrome} className="pointer-events-none absolute inset-0">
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
        style={{ opacity: 0, transform: "translate3d(32vw, 0, 0)" }}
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
          getLenis()?.start();
          setVisible(false);
        }}
      >
        Skip
      </button>
    </div>
  );
}
