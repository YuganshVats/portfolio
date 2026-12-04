import { useEffect, useRef } from "react";
import { useLenisReady } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Options = {
  y?: number;
  delay?: number;
  start?: string;
};

export function useScrollAnimation<T extends HTMLElement>(options?: Options) {
  const ref = useRef<T>(null);
  const ready = useLenisReady();
  const reduced = useReducedMotion();
  const y = options?.y ?? 32;
  const delay = options?.delay ?? 0;
  const start = options?.start ?? "top 86%";

  useEffect(() => {
    const element = ref.current;
    if (!ready || reduced || !element) return;
    let revert = () => {};
    let cancelled = false;

    void import("gsap").then(async ({ default: gsap }) => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !ref.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.from(ref.current, {
          y,
          opacity: 0,
          duration: 0.9,
          delay,
          ease: "power4.out",
          scrollTrigger: { trigger: ref.current, start },
        });
      });
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert();
    };
  }, [delay, ready, reduced, start, y]);

  return ref;
}
