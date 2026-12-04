import { useEffect, type RefObject } from "react";
import { useLenisReady } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function useSocialSceneTransition(sectionRef: RefObject<HTMLElement | null>) {
  const ready = useLenisReady();
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!ready || reduced || !el) return;
    let revert = () => {};
    let cancelled = false;

    void (async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !sectionRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const inner = el.querySelector<HTMLElement>("[data-scene-stage]");
        if (!inner) return;

        // Smooth enter transition as section scrolls into view
        gsap.fromTo(
          inner,
          { opacity: 0.25, scale: 0.94, y: 36 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "top 25%",
              scrub: 0.5,
              refreshPriority: -1,
            },
          },
        );

        // Smooth exit transition as section scrolls out into the next scene
        gsap.fromTo(
          inner,
          { opacity: 1, scale: 1, y: 0 },
          {
            opacity: 0.25,
            scale: 0.94,
            y: -36,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "bottom 75%",
              end: "bottom 10%",
              scrub: 0.5,
              refreshPriority: -1,
            },
          },
        );
      }, el);

      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert();
    };
  }, [ready, reduced, sectionRef]);
}
