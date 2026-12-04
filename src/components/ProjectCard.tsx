import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { useLenisReady } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = {
  project: Project;
  featuredIndex: number | null;
  setProjectSlot: (index: number, element: HTMLDivElement | null) => void;
  setMeta: (index: number, element: HTMLDivElement | null) => void;
};

export function ProjectCard({ project, featuredIndex, setProjectSlot, setMeta }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const parallax = useRef<HTMLDivElement>(null);
  const ready = useLenisReady();
  const reduced = useReducedMotion();
  const featured = featuredIndex !== null;

  useEffect(() => {
    if (!ready || reduced || featured || !parallax.current || !frame.current) return;
    const node = parallax.current;
    const trigger = frame.current;
    let revert = () => {};
    let cancelled = false;
    void Promise.all([import("gsap"), import("@/animations/scrollAnimations")]).then(
      ([{ default: gsap }, { revealParallax }]) => {
        if (cancelled) return;
        const ctx = gsap.context(() => revealParallax(node, trigger));
        revert = () => ctx.revert();
      },
    );
    return () => {
      cancelled = true;
      revert();
    };
  }, [featured, ready, reduced]);

  return (
    <article className={`${project.spanClass} ${featured ? "is-featured" : ""}`}>
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className="group block"
        aria-label={`View project ${project.title}`}
      >
        <div
          ref={(element) => {
            frame.current = element;
            if (featuredIndex !== null) setProjectSlot(featuredIndex, element);
          }}
          data-radius="22"
          className={`relative overflow-hidden rounded-[22px] border border-line bg-card ${project.frameClass}`}
        >
          {featured ? null : (
            <div ref={parallax} className="h-full w-full">
              <img
                src={project.image}
                alt={project.imageAlt}
                width={project.width}
                height={project.height}
                loading="lazy"
                className="h-full w-full scale-110 object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.16]"
              />
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/30" />
          <span className="pointer-events-none absolute bottom-4 right-4 flex translate-y-2 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-fg opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            View Project <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </div>
        <div
          ref={(element) => {
            if (featuredIndex !== null) setMeta(featuredIndex, element);
          }}
          className="card-meta-reveal pt-4"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl tracking-tight">{project.title}</h3>
            <span className="font-mono text-[11px] text-muted">{project.number}</span>
          </div>
          <p className="mt-2 max-w-prose text-sm text-muted transition-colors duration-300 group-hover:text-fg">
            {project.summary}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {project.category}
            </span>
            {project.tech.slice(0, 3).map((tech) => (
              <span key={tech} className="rounded-full border border-line px-2 py-1 font-mono text-[10px] text-muted">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
