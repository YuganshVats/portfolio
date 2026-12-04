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
  const ready = useLenisReady();
  const reduced = useReducedMotion();
  let featuredCursor = 0;

  useEffect(() => {
    if (!ready || reduced || !heading.current) return;
    const element = heading.current;
    let revert = () => {};
    let cancelled = false;
    void import("@/animations/scrollAnimations").then(({ revealSplit }) => {
      if (cancelled) return;
      void import("gsap").then(({ default: gsap }) => {
        if (cancelled) return;
        const ctx = gsap.context(() => revealSplit(element));
        revert = () => ctx.revert();
      });
    });
    return () => {
      cancelled = true;
      revert();
    };
  }, [ready, reduced]);

  return (
    <section id="projects" ref={sectionRef} className="px-5 pb-24 pt-8 md:px-10 md:pb-32 md:pt-6">
      <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
        <h2
          ref={heading}
          className="overflow-hidden font-display text-section font-medium leading-[0.88] tracking-[-0.045em]"
        >
          {"SELECTED PROJECTS".split("").map((char, index) => (
            <span key={`${char}-${index}`} className="inline-block overflow-hidden">
              <span data-char className="inline-block">
                {char === " " ? "\u00A0" : char}
              </span>
            </span>
          ))}
        </h2>
        <p className="max-w-xs text-sm text-muted">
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
