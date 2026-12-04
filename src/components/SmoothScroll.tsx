import { useEffect, useState, type ReactNode } from "react";
import { LenisReadyContext, setLenisInstance } from "@/hooks/useLenis";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cleanup = () => {};
    let cancelled = false;

    void (async () => {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
      });
      setLenisInstance(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      if (document.documentElement.dataset.intro === "1") lenis.stop();
      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setReady(true);
      cleanup = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        setLenisInstance(null);
        setReady(false);
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return <LenisReadyContext.Provider value={ready}>{children}</LenisReadyContext.Provider>;
}
