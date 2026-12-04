import { useEffect, useRef } from "react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { useLenisReady } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = {
  sectionRef: (element: HTMLElement | null) => void;
  setProjectSlot: (index: number, element: HTMLDivElement | null) => void;
  setMeta: (index: number, element: HTMLDivElement | null) => void;
};

export function ProjectGallery({ sectionRef, setProjectSlot, setMeta }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const subtitle = useRef<HTMLParagraphElement>(null);
  const ready = useLenisReady();
  const reduced = useReducedMotion();
  let featuredCursor = 0;

  useEffect(() => {
    if (!ready || reduced || !heading.current) return;
    const element = heading.current;
    const sub = subtitle.current;
    let revert = () => {};
    let cancelled = false;

    void (async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const chars = element.querySelectorAll<HTMLElement>("[data-char]");
        gsap.fromTo(
          chars,
          { yPercent: 115, opacity: 0, rotateX: -25 },
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.9,
            stagger: 0.045,
            ease: "power4.out",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
              once: true,
            },
          },
        );

        if (sub) {
          gsap.fromTo(
            sub,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: 0.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 86%",
                once: true,
              },
            },
          );
        }
      });

      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert();
    };
  }, [ready, reduced]);

  return (
    <section id="projects" ref={sectionRef} className="px-5 pb-24 pt-16 md:px-10 md:pb-32 md:pt-24">
      <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
        <h2
          ref={heading}
          className="overflow-hidden font-display text-section font-medium leading-[0.88] tracking-[-0.045em]"
        >
          {"PROJECTS".split("").map((char, index) => (
            <span key={`${char}-${index}`} className="inline-block overflow-hidden">
              <span data-char className="inline-block">
                {char}
              </span>
            </span>
          ))}
        </h2>
        <p ref={subtitle} className="max-w-xs text-sm text-muted">
          A collection of things I've built, explored, and experimented with.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-x-5 gap-y-10 md:grid-cols-12 md:gap-y-14">
        {projects.map((project) => {
          const featuredIndex = project.hero ? featuredCursor++ : null;
          return (
            <ProjectCard
              key={project.slug}
              project={project}
              featuredIndex={featuredIndex}
              setProjectSlot={setProjectSlot}
              setMeta={setMeta}
            />
          );
        })}
      </div>
    </section>
  );
}
