import { Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { getProject, projects } from "@/data/projects";
import { MagneticButton } from "@/components/MagneticButton";
import { Footer } from "@/components/Footer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getLenis } from "@/hooks/useLenis";

const EASE = [0.16, 1, 0.3, 1] as const;

type Shot = { src: string; alt: string; width?: number; height?: number };

/* Cards with a soft light that follows the cursor */
function FeatureCard({ text, variants }: { text: string; variants: Variants }) {
  const onMove = (e: MouseEvent<HTMLLIElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <motion.li
      variants={variants}
      onMouseMove={onMove}
      className="group relative overflow-hidden rounded-2xl border border-line p-5 transition-colors duration-300 hover:border-fg/40"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(240px circle at var(--x, 50%) var(--y, 50%), color-mix(in srgb, currentColor 10%, transparent), transparent 70%)",
        }}
      />
      <div className="relative flex items-start gap-3">
        <span
          aria-hidden="true"
          className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fg text-bg transition-transform duration-300 group-hover:scale-110"
        >
          <Check size={13} strokeWidth={3} />
        </span>
        <span className="text-[15px] leading-snug">{text}</span>
      </div>
    </motion.li>
  );
}

export function ProjectDetails({ slug }: { slug: string }) {
  const project = getProject(slug);
  const router = useRouter();
  const reduced = useReducedMotion();
  const [active, setActive] = useState<Shot | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: pageProgress } = useScroll();
  const progress = useSpring(pageProgress, { stiffness: 140, damping: 24, mass: 0.3 });
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  const heroY = useTransform(heroProgress, [0, 1], reduced ? [0, 0] : [28, -28]);

  useEffect(() => {
    getLenis()?.scrollTo(0, { immediate: true });
    setActive(null);
  }, [slug]);

  /* Lightbox: Esc to close, pause smooth-scroll while open */
  useEffect(() => {
    if (!active) return;
    const lenis = getLenis();
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [active]);

  if (!project) {
    return (
      <main className="flex min-h-screen flex-col items-start justify-center px-6">
        <p className="text-sm text-muted">Project not found</p>
        <h1 className="mt-3 font-display text-4xl">That page is not in the list.</h1>
        <Link to="/" className="mt-6 rounded-full border border-line px-4 py-2 text-sm">
          Back home
        </Link>
      </main>
    );
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const words = project.title.split(" ");

  const d = (n: number) => (reduced ? 0 : n);

  const listVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduced ? 0 : 0.07 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: d(0.6), ease: EASE } },
  };

  return (
    <>
      {/* Reading progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-fg"
      />

      <main className="relative overflow-x-clip px-5 pb-24 pt-28 md:px-10">
        {/* Ambient glow */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-10 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-fg/[0.07] blur-[110px]"
          animate={reduced ? undefined : { x: [-40, 40, -40], scale: [1, 1.12, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="mx-auto w-full max-w-6xl">
          {/* Back */}
          <motion.button
            type="button"
            initial={{ opacity: 0, x: reduced ? 0 : -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: d(0.5), ease: EASE }}
            onClick={() => {
              if (window.history.length > 1) router.history.back();
              else void router.navigate({ to: "/", hash: "projects" });
            }}
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-4 py-2 text-sm backdrop-blur transition-colors hover:bg-fg hover:text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <ArrowLeft
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back
          </motion.button>

          {/* Title block: the one orchestrated entrance */}
          <header className="mt-12 grid gap-10 md:grid-cols-[1.6fr_1fr] md:items-end">
            <div>
              <h1
                aria-label={project.title}
                className="font-display text-section font-medium leading-[0.95] tracking-[-0.045em]"
              >
                {words.map((word, i) => (
                  <span
                    key={word + i}
                    aria-hidden="true"
                    className="mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-bottom"
                  >
                    <motion.span
                      className="inline-block"
                      initial={{ y: reduced ? 0 : "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: d(0.9), ease: EASE, delay: d(0.12 + i * 0.07) }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p
                initial={{ opacity: 0, y: reduced ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: d(0.7), ease: EASE, delay: d(0.5) }}
                className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
              >
                {project.summary}
              </motion.p>
            </div>

            <motion.dl
              initial={{ opacity: 0, y: reduced ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: d(0.7), ease: EASE, delay: d(0.65) }}
              className="grid grid-cols-3 gap-4 border-t border-line pt-5 text-sm md:grid-cols-1 md:gap-4 md:border-l md:border-t-0 md:pl-8 md:pt-0"
            >
              {[
                ["Category", project.category],
                ["Year", project.year],
                ["Project", project.number],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-muted">{label}</dt>
                  <dd className="mt-1 font-medium">{value}</dd>
                </div>
              ))}
            </motion.dl>
          </header>

          {/* Hero image: curtain reveal, then gentle parallax. Never cropped. */}
          <motion.figure
            ref={heroRef}
            initial={{ clipPath: reduced ? "inset(0% round 24px)" : "inset(14% 8% 14% 8% round 40px)", opacity: 0 }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 24px)", opacity: 1 }}
            transition={{ duration: d(1.2), ease: EASE, delay: d(0.35) }}
            className="mt-14 overflow-hidden rounded-3xl border border-line bg-fg/[0.03] p-3 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.5)] md:p-6"
          >
            <motion.img
              src={project.image}
              alt={project.imageAlt}
              width={project.width}
              height={project.height}
              style={{ y: heroY }}
              initial={{ scale: reduced ? 1 : 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: d(1.6), ease: EASE, delay: d(0.35) }}
              className="mx-auto h-auto max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
            />
          </motion.figure>

          {/* Content + sticky sidebar */}
          <div className="mt-20 grid gap-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
            <div className="space-y-16">
              <motion.section
                aria-labelledby="overview-heading"
                initial={{ opacity: 0, y: reduced ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: d(0.8), ease: EASE }}
              >
                <h2 id="overview-heading" className="font-display text-2xl tracking-tight md:text-3xl">
                  About this project
                </h2>
                <p className="mt-5 max-w-[62ch] text-lg leading-[1.75] text-fg/85">{project.overview}</p>
              </motion.section>

              <section aria-labelledby="features-heading">
                <h2 id="features-heading" className="font-display text-2xl tracking-tight md:text-3xl">
                  What it does
                </h2>
                <motion.ul
                  variants={listVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-80px" }}
                  className="mt-6 grid gap-3 sm:grid-cols-2"
                >
                  {project.features.map((feature) => (
                    <FeatureCard key={feature} text={feature} variants={itemVariants} />
                  ))}
                </motion.ul>
              </section>
            </div>

            <motion.aside
              initial={{ opacity: 0, x: reduced ? 0 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: d(0.8), ease: EASE }}
              className="self-start lg:sticky lg:top-24"
            >
              <section
                aria-labelledby="stack-heading"
                className="rounded-3xl border border-line bg-bg/60 p-6 backdrop-blur"
              >
                <h2 id="stack-heading" className="text-sm text-muted">
                  Built with
                </h2>
                <motion.ul
                  variants={listVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {project.tech.map((item) => (
                    <motion.li
                      key={item}
                      variants={{
                        hidden: { opacity: 0, scale: reduced ? 1 : 0.85 },
                        show: { opacity: 1, scale: 1, transition: { duration: d(0.4), ease: EASE } },
                      }}
                      whileHover={reduced ? undefined : { y: -2 }}
                      className="rounded-full bg-fg/[0.06] px-3 py-1.5 text-sm"
                    >
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>

                {(project.github || project.live) && (
                  <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-6">
                    {project.live ? (
                      <MagneticButton href={project.live} external>
                        Live demo <ArrowUpRight size={14} />
                      </MagneticButton>
                    ) : null}
                    {project.github ? (
                      <MagneticButton href={project.github} external variant="outline">
                        GitHub <ArrowUpRight size={14} />
                      </MagneticButton>
                    ) : null}
                  </div>
                )}
              </section>
            </motion.aside>
          </div>

          {/* Gallery: click any shot to open it full size */}
          {project.gallery.length > 0 && (
            <section aria-labelledby="gallery-heading" className="mt-24">
              <h2 id="gallery-heading" className="font-display text-2xl tracking-tight md:text-3xl">
                Screenshots
              </h2>
              <div className="mt-6 columns-1 gap-4 sm:columns-2">
                {project.gallery.map((shot, i) => (
                  <motion.button
                    key={shot.src + shot.alt}
                    type="button"
                    onClick={() => setActive(shot)}
                    aria-label={`Open screenshot: ${shot.alt}`}
                    initial={{ opacity: 0, y: reduced ? 0 : 40, scale: reduced ? 1 : 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: d(0.8), ease: EASE, delay: d((i % 2) * 0.08) }}
                    className="group relative mb-4 block w-full break-inside-avoid cursor-zoom-in overflow-hidden rounded-2xl border border-line bg-fg/[0.03] p-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <motion.img
                      layoutId={`shot-${shot.src}`}
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      className="h-auto w-full rounded-xl transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </motion.button>
                ))}
              </div>
            </section>
          )}

          {/* Next project */}
          {next ? (
            <Link
              to="/projects/$slug"
              params={{ slug: next.slug }}
              className="group relative mt-24 block overflow-hidden rounded-3xl border border-line p-8 transition-colors duration-500 hover:bg-fg hover:text-bg md:p-12"
            >
              <p className="text-sm text-muted transition-colors duration-500 group-hover:text-bg/70">
                Next project
              </p>
              <div className="mt-3 flex items-end justify-between gap-6">
                <p className="font-display text-4xl tracking-tight transition-transform duration-500 ease-out group-hover:translate-x-2 md:text-6xl">
                  {next.title}
                </p>
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-current transition-transform duration-500 ease-out group-hover:rotate-45"
                >
                  <ArrowUpRight size={24} />
                </span>
              </div>
            </Link>
          ) : null}
        </div>
      </main>
      <Footer />

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.alt}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-bg/80 p-4 backdrop-blur-xl md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: d(0.3) }}
            onClick={() => setActive(null)}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setActive(null)}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg/70 transition-colors hover:bg-fg hover:text-bg focus-visible:outline focus-visible:outline-2"
            >
              <X size={18} aria-hidden="true" />
            </button>
            <motion.img
              layoutId={`shot-${active.src}`}
              src={active.src}
              alt={active.alt}
              transition={{ duration: d(0.6), ease: EASE }}
              className="max-h-full max-w-full rounded-2xl border border-line object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}