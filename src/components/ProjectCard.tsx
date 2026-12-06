import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  featuredIndex: number | null;
  setProjectSlot: (index: number, element: HTMLDivElement | null) => void;
  setMeta: (index: number, element: HTMLDivElement | null) => void;
  cardRef?: (element: HTMLElement | null) => void;
};

export function ProjectCard({
  project,
  featuredIndex,
  setProjectSlot,
  setMeta,
  cardRef,
}: Props) {
  const featured = featuredIndex !== null;

  return (
    <article
      ref={cardRef}
      className={`w-[78vw] max-w-[480px] shrink-0 select-none sm:w-[50vw] md:w-[38vw] lg:w-[34vw] ${
        featured ? "is-featured" : ""
      }`}
    >
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className="group block"
        aria-label={`View project ${project.title}`}
      >
        <div
          ref={(element) => {
            if (featuredIndex !== null) setProjectSlot(featuredIndex, element);
          }}
          data-radius="22"
          className="relative h-[240px] w-full overflow-hidden rounded-[22px] border border-line bg-card sm:h-[290px] md:h-[340px] lg:h-[370px]"
        >
          {featured ? null : (
            <img
              src={project.image}
              alt={project.imageAlt}
              width={project.width}
              height={project.height}
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/25" />
          <span className="pointer-events-none absolute bottom-4 right-4 z-10 flex translate-y-2 items-center gap-2 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-fg opacity-0 backdrop-blur-md transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            View Project <ArrowUpRight size={13} aria-hidden="true" />
          </span>
        </div>

        <div
          ref={(element) => {
            if (featuredIndex !== null) setMeta(featuredIndex, element);
          }}
          className="card-meta-reveal pt-4"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-xl tracking-tight text-fg sm:text-2xl">
              {project.title}
            </h3>
            <span className="font-mono text-[11px] text-muted">{project.number}</span>
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-fg">
            {project.summary}
          </p>
        </div>
      </Link>
    </article>
  );
}
