import { useEffect, useRef, useState } from "react";
import { GitHubSection } from "@/components/GitHubSection";
import { InstagramSection } from "@/components/InstagramSection";
import { LinkedInSection } from "@/components/LinkedInSection";
import { useLenisReady } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ConnectStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeScene, setActiveScene] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const ready = useLenisReady();
  const reduced = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!ready || reduced || !stage) return;

    let revert = () => {};
    let cancelled = false;

    void (async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !stageRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 1024px)", () => {
          const l0 = stage.querySelector<HTMLElement>('[data-connect-layer="0"]');
          const l1 = stage.querySelector<HTMLElement>('[data-connect-layer="1"]');
          const l2 = stage.querySelector<HTMLElement>('[data-connect-layer="2"]');
          if (!l0 || !l1 || !l2) return;

          gsap.set(l0, { opacity: 1, scale: 1, yPercent: 0, pointerEvents: "auto", zIndex: 3 });
          gsap.set(l1, { opacity: 0, scale: 0.94, yPercent: 10, pointerEvents: "none", zIndex: 2 });
          gsap.set(l2, { opacity: 0, scale: 0.94, yPercent: 10, pointerEvents: "none", zIndex: 1 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: "+=220%",
              pin: true,
              scrub: 0.65,
              refreshPriority: -2,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                const next = p < 0.36 ? 0 : p < 0.8 ? 1 : 2;
                setActiveScene((prev) => (prev === next ? prev : next));
                l0.style.pointerEvents = next === 0 ? "auto" : "none";
                l1.style.pointerEvents = next === 1 ? "auto" : "none";
                l2.style.pointerEvents = next === 2 ? "auto" : "none";
                l0.style.zIndex = next === 0 ? "3" : "1";
                l1.style.zIndex = next === 1 ? "3" : "1";
                l2.style.zIndex = next === 2 ? "3" : "1";
              },
            },
          });

          // 0.00 -> 0.24: Hold Instagram
          // 0.24 -> 0.48: Smooth transition Instagram -> LinkedIn
          tl.to(l0, { opacity: 0, scale: 0.92, yPercent: -6, duration: 0.24, ease: "power2.inOut" }, 0.24);
          tl.to(l1, { opacity: 1, scale: 1, yPercent: 0, duration: 0.24, ease: "power2.out" }, 0.26);

          // 0.48 -> 0.70: Hold LinkedIn
          // 0.70 -> 0.94: Smooth transition LinkedIn -> GitHub
          tl.to(l1, { opacity: 0, scale: 0.92, yPercent: -6, duration: 0.24, ease: "power2.inOut" }, 0.7);
          tl.to(l2, { opacity: 1, scale: 1, yPercent: 0, duration: 0.24, ease: "power2.out" }, 0.72);
          tl.to({}, { duration: 0.06 }, 0.94);

          return () => {
            tl.kill();
          };
        });
      }, stage);

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      const t1 = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 350);

      revert = () => {
        window.clearTimeout(t1);
        ctx.revert();
      };
    })();

    return () => {
      cancelled = true;
      revert();
    };
  }, [ready, reduced]);

  return (
    <div
      ref={stageRef}
      className="relative lg:h-[100dvh] lg:overflow-hidden"
    >
      <div data-connect-layer="0" className="relative lg:absolute lg:inset-0">
        <InstagramSection activeOverride={isDesktop && !reduced ? activeScene === 0 : undefined} />
      </div>
      <div data-connect-layer="1" className="relative lg:absolute lg:inset-0">
        <LinkedInSection activeOverride={isDesktop && !reduced ? activeScene === 1 : undefined} />
      </div>
      <div data-connect-layer="2" className="relative lg:absolute lg:inset-0">
        <GitHubSection activeOverride={isDesktop && !reduced ? activeScene === 2 : undefined} />
      </div>
    </div>
  );
}
