import { useEffect, type ReactNode } from "react";
import type { ScrapPhoto } from "@/data/scrapbookImages";
import { DraggableCard } from "@/components/DraggableCard";
import { useInView } from "@/hooks/useInView";
import { useLenisReady } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = {
  id?: string;
  photos: ScrapPhoto[];
  children: (active: boolean) => ReactNode;
};

export function ScrapbookScene({ id, photos, children }: Props) {
  const { ref, inView } = useInView<HTMLElement>({ once: true, threshold: 0.2 });
  const ready = useLenisReady();
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!ready || reduced || !el) return;
    let revert = () => {};
    let cancelled = false;

    void (async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !ref.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const inner = el.querySelector<HTMLElement>("[data-scene-center]");
        if (!inner) return;
        gsap.fromTo(
          inner,
          { opacity: 0.85, y: 24 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "top 30%",
              scrub: true,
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
  }, [ready, reduced, ref]);

  return (
    <section
      id={id}
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden border-t border-line/60 px-5 py-24 md:px-12 md:py-28"
    >
      {photos.map((photo, index) => (
        <DraggableCard
          key={`${photo.src}-${photo.top ?? photo.bottom}`}
          photo={photo}
          bounds={ref}
          active={inView}
          index={index}
        />
      ))}
      <div
        data-scene-center
        className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center justify-center"
      >
        {children(inView)}
      </div>
    </section>
  );
}
