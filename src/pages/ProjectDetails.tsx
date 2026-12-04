import { Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { getProject, projects } from "@/data/projects";
import { MagneticButton } from "@/components/MagneticButton";
import { Footer } from "@/components/Footer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useEffect } from "react";
import { getLenis } from "@/hooks/useLenis";

export function ProjectDetails({ slug }: { slug: string }) {
  const project = getProject(slug);
  const router = useRouter();
  const reduced = useReducedMotion();

  useEffect(() => {
    getLenis()?.scrollTo(0, { immediate: true });
  }, [slug]);

  if (!project) {
    return (
      <main className="flex min-h-screen flex-col items-start justify-center px-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Missing project</p>
        <h1 className="mt-3 font-display text-4xl">That page is not in the list.</h1>
        <Link to="/" className="mt-6 rounded-full border border-line px-4 py-2 text-sm">
          Back home
        </Link>
      </main>
    );
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: reduced ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <main className="px-5 pb-20 pt-28 md:px-10">
        <button
          type="button"
          onClick={() => {
            if (window.history.length > 1) router.history.back();
            else void router.navigate({ to: "/", hash: "projects" });
          }}
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:bg-fg hover:text-bg"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back
        </button>

        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          {project.number} / {project.category} / {project.year}
        </p>
        <h1 className="mt-3 max-w-5xl font-display text-section font-medium leading-[0.9] tracking-[-0.045em]">
          {project.title}
        </h1>
        <p className="mt-5 max-w-2xl text-base text-muted">{project.summary}</p>

        <img
          src={project.image}
          alt={project.imageAlt}
          width={project.width}
          height={project.height}
          className="mt-10 max-h-[78vh] w-full rounded-[28px] border border-line object-cover"
        />

        <div className="mt-12 grid gap-10 md:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Overview</h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed">{project.overview}</p>
          </div>
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Features</h2>
            <ul className="mt-3 space-y-3 text-sm text-muted">
              {project.features.map((feature) => (
                <li key={feature} className="border-t border-line pt-3">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="mt-12 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Tech stack</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <li key={item} className="rounded-full border border-line px-3 py-1 font-mono text-[11px]">
              {item}
            </li>
          ))}
        </ul>

        {(project.github || project.live) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.github ? (
              <MagneticButton href={project.github} external>
                GitHub <ArrowUpRight size={14} />
              </MagneticButton>
            ) : null}
            {project.live ? (
              <MagneticButton href={project.live} external variant="outline">
                Live Demo <ArrowUpRight size={14} />
              </MagneticButton>
            ) : null}
          </div>
        )}

        <h2 className="mt-14 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Gallery</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {project.gallery.map((shot) => (
            <img
              key={shot.src + shot.alt}
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              loading="lazy"
              className="w-full rounded-3xl border border-line object-cover"
            />
          ))}
        </div>

        {next ? (
          <Link
            to="/projects/$slug"
            params={{ slug: next.slug }}
            className="mt-16 flex items-end justify-between border-t border-line pt-8"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Next project</p>
              <p className="mt-2 font-display text-3xl tracking-tight md:text-5xl">{next.title}</p>
            </div>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        ) : null}
      </main>
      <Footer />
    </motion.div>
  );
}
