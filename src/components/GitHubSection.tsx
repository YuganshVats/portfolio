import { useEffect, useRef, useState } from "react";
import { ExternalLink, GitCommitHorizontal, Star } from "lucide-react";
import { motion } from "motion/react";
import githubLogo from "@/assets/logos/github.svg";
import { siteConfig } from "@/config/siteConfig";
import { githubPhotos } from "@/data/scrapbookImages";
import { DraggableCard } from "@/components/DraggableCard";
import { HandwrittenHeading } from "@/components/HandwrittenHeading";
import { MagneticButton } from "@/components/MagneticButton";
import { useInView } from "@/hooks/useInView";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  isPlaceholder?: boolean;
};

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  Python: "#3776AB",
  "C++": "#00599C",
  HTML: "#E34F26",
  CSS: "#1572B6",
};

const SAMPLE_REPOS: Repo[] = [
  {
    id: 1,
    name: "portfolio-experience",
    description: "Sample repository placeholder — replace with live GitHub repositories.",
    language: "TypeScript",
    stargazers_count: 0,
    html_url: siteConfig.github.url,
    isPlaceholder: true,
  },
  {
    id: 2,
    name: "creative-motion-lab",
    description: "Sample repository placeholder — WebGL & GSAP experiments.",
    language: "JavaScript",
    stargazers_count: 0,
    html_url: siteConfig.github.url,
    isPlaceholder: true,
  },
];

const cardBase =
  "rounded-2xl border border-white/10 bg-[#0b0d11]/95 p-3.5 text-center shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-white/30 sm:p-4 lg:bg-[#0b0d11]/90 lg:backdrop-blur-xl";

export function GitHubSection({ activeOverride }: { activeOverride?: boolean }) {
  const { ref, inView } = useInView<HTMLElement>({ once: true, threshold: 0.16 });
  const stageRef = useRef<HTMLElement | null>(null);
  const active = activeOverride ?? inView;
  const [repos, setRepos] = useState<Repo[]>(SAMPLE_REPOS);
  const [canDrag, setCanDrag] = useState(false);

  useEffect(() => {
    setCanDrag(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  useEffect(() => {
    const username = siteConfig.github.username;
    const controller = new AbortController();
    void fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=3`, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then(async (response) => {
        if (!response.ok) return;
        const data = (await response.json()) as Repo[];
        if (Array.isArray(data) && data.length > 0) {
          setRepos(data.slice(0, 2));
        }
      })
      .catch(() => {
        // Keep sample placeholder repos when offline or rate-limited
      });
    return () => controller.abort();
  }, []);

  const heatmapCells = Array.from({ length: 7 * 14 }, (_, index) => {
    const band = (index * 13 + 3) % 5;
    return band === 0 ? 0.9 : band === 1 ? 0.55 : band === 2 ? 0.28 : 0.1;
  });

  return (
    <section
      id="github-scene"
      ref={(node) => {
        ref.current = node;
        stageRef.current = node;
      }}
      className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden border-t border-line/60 bg-bg px-4 py-6 sm:px-6 sm:py-10 md:px-10 lg:py-8"
    >
      {/* Bigger Draggable Photos (Rectangular + Circle) */}
      {githubPhotos.map((photo, index) => (
        <DraggableCard
          key={`${photo.src}-${photo.top ?? photo.bottom}`}
          photo={photo}
          bounds={stageRef}
          active={active}
          index={index}
        />
      ))}

      <div className="relative z-10 mx-auto h-full w-full max-w-6xl">
        <div className="flex h-full flex-col items-center justify-between py-2 lg:relative lg:justify-center lg:py-0">
          {/* Top pair on mobile/tablet; absolute scattered on lg+ */}
          <div className="grid w-full grid-cols-2 items-start gap-2.5 sm:gap-4 lg:contents">
            {/* 1. GitHub Profile Card (Top-Left, tilted -4deg) */}
            <motion.article
              drag={canDrag}
              dragConstraints={stageRef}
              dragElastic={0.14}
              dragMomentum={false}
              whileHover={canDrag ? { scale: 1.04, zIndex: 30 } : undefined}
              initial={{ opacity: 0, x: -24, y: 16 }}
              animate={active ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -24, y: 16 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{ rotate: canDrag ? -4 : -2 }}
              className={`${cardBase} flex flex-col items-center ${
                canDrag ? "cursor-grab active:cursor-grabbing" : ""
              } lg:pointer-events-auto lg:absolute lg:left-2 lg:top-[14%] lg:w-[255px]`}
            >
              <img
                src={siteConfig.profileImage}
                alt={siteConfig.github.username}
                width={44}
                height={44}
                draggable={false}
                className="h-10 w-10 rounded-full border border-white/25 object-cover sm:h-11 sm:w-11"
              />
              <div className="mt-2 min-w-0 max-w-full sm:mt-2.5">
                <h4 className="truncate font-display text-sm font-medium text-fg">{siteConfig.name}</h4>
                <p className="truncate font-mono text-[11px] text-muted">
                  @{siteConfig.github.username}
                </p>
              </div>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted sm:mt-2 sm:line-clamp-none">
                Editable developer profile summary.
              </p>
              <a
                href={siteConfig.github.url}
                target="_blank"
                rel="noreferrer"
                onPointerDown={(e) => e.stopPropagation()}
                className="mt-2.5 inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-fg transition-colors hover:bg-fg hover:text-bg sm:mt-3 sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[10px]"
              >
                View Profile
                <ExternalLink size={10} aria-hidden="true" />
              </a>
            </motion.article>

            {/* 2. Floating Repository Cards (Top-Right, tilted 3deg) */}
            <div className="flex flex-col gap-2.5 sm:gap-3 lg:pointer-events-auto lg:absolute lg:right-2 lg:top-[8%] lg:w-[275px]">
              {repos.map((repo, idx) => {
                const langColor = (repo.language && LANG_COLORS[repo.language]) || "#a1a1aa";
                return (
                  <motion.div
                    key={repo.id}
                    drag={canDrag}
                    dragConstraints={stageRef}
                    dragElastic={0.14}
                    dragMomentum={false}
                    whileHover={canDrag ? { scale: 1.04, zIndex: 30 } : undefined}
                    initial={{ opacity: 0, x: 24, y: 14 }}
                    animate={active ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: 24, y: 14 }}
                    transition={{ duration: 0.6, delay: 0.35 + idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                    style={{ rotate: canDrag ? (idx === 0 ? 3 : -2) : idx === 0 ? 2 : -1 }}
                    className={`${cardBase} flex flex-col items-center ${
                      canDrag ? "cursor-grab active:cursor-grabbing" : ""
                    }`}
                  >
                    <div className="flex max-w-full items-center justify-center gap-1.5 sm:gap-2">
                      <span className="truncate font-mono text-xs font-medium text-fg">
                        {repo.name}
                      </span>
                      {!repo.isPlaceholder ? (
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-muted">
                          <Star size={10} aria-hidden="true" />
                          {repo.stargazers_count}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted sm:mt-1.5">
                      {repo.description || "Repository on GitHub."}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center justify-center gap-2 font-mono text-[9px] text-muted sm:mt-2.5 sm:gap-4 sm:text-[10px]">
                      <span className="inline-flex items-center gap-1">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: langColor }}
                          aria-hidden="true"
                        />
                        {repo.language || "Code"}
                      </span>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        onPointerDown={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-fg/80 hover:text-fg"
                      >
                        View
                        <ExternalLink size={9} aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Central GitHub Logo + Handwritten Heading + View GitHub CTA */}
          <div className="relative z-20 my-2 flex flex-col items-center text-center lg:my-0">
            <motion.img
              src={githubLogo}
              alt="GitHub"
              width={56}
              height={56}
              initial={{ opacity: 0, scale: 0.75 }}
              animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.75 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-2 h-12 w-12 sm:mb-3 sm:h-14 sm:w-14"
            />
            <HandwrittenHeading
              text="GitHub"
              active={active}
              accentColor="#ffffff"
              showUnderline={false}
              gradientClassName="bg-gradient-to-r from-[#ffffff] via-[#d4d4d8] to-[#71717a] bg-clip-text text-transparent"
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.5, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 sm:mt-5"
            >
              <MagneticButton href={siteConfig.github.url} external>
                View GitHub
              </MagneticButton>
            </motion.div>
          </div>

          {/* Bottom pair on mobile/tablet; absolute scattered on lg+ */}
          <div className="grid w-full grid-cols-2 items-start gap-2.5 sm:gap-4 lg:contents">
            {/* 3. Commit Activity Heatmap (Bottom-Left, tilted 3deg) */}
            <motion.article
              drag={canDrag}
              dragConstraints={stageRef}
              dragElastic={0.14}
              dragMomentum={false}
              whileHover={canDrag ? { scale: 1.04, zIndex: 30 } : undefined}
              initial={{ opacity: 0, x: -20, y: 24 }}
              animate={active ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -20, y: 24 }}
              transition={{ duration: 0.65, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{ rotate: canDrag ? 3 : 2 }}
              className={`${cardBase} flex flex-col items-center overflow-hidden ${
                canDrag ? "cursor-grab active:cursor-grabbing" : ""
              } lg:pointer-events-auto lg:absolute lg:bottom-[10%] lg:left-6 lg:w-[255px]`}
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted sm:text-[10px]">
                Activity Grid
              </p>
              <div className="mt-2 grid grid-flow-col grid-rows-7 gap-0.5 sm:mt-2.5 sm:gap-1" aria-hidden="true">
                {heatmapCells.map((opacity, idx) => (
                  <span
                    key={idx}
                    className="h-2 w-2 rounded-[2px] bg-[#39d353] transition-transform duration-150 hover:scale-125 sm:h-2.5 sm:w-2.5"
                    style={{ opacity }}
                  />
                ))}
              </div>
            </motion.article>

            {/* 4. Recent Activity Card (Bottom-Right, tilted -4deg) */}
            <motion.article
              drag={canDrag}
              dragConstraints={stageRef}
              dragElastic={0.14}
              dragMomentum={false}
              whileHover={canDrag ? { scale: 1.04, zIndex: 30 } : undefined}
              initial={{ opacity: 0, x: 20, y: 24 }}
              animate={active ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: 20, y: 24 }}
              transition={{ duration: 0.65, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
              style={{ rotate: canDrag ? -4 : -2 }}
              className={`${cardBase} flex flex-col items-center ${
                canDrag ? "cursor-grab active:cursor-grabbing" : ""
              } lg:pointer-events-auto lg:absolute lg:bottom-[8%] lg:right-6 lg:w-[265px]`}
            >
              <div className="flex items-center justify-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted sm:text-[10px]">
                <GitCommitHorizontal size={12} aria-hidden="true" />
                <span>Recent Activity</span>
              </div>
              <div className="mt-2 w-full space-y-1.5 font-mono text-[10px] sm:mt-2.5 sm:space-y-2 sm:text-[11px]">
                <div className="rounded-lg border border-line/70 bg-bg/60 px-2 py-1.5 sm:px-2.5 sm:py-2">
                  <p className="truncate text-fg">feat: update skills particle grid</p>
                  <p className="mt-0.5 text-[9px] text-muted sm:text-[10px]">portfolio · recently</p>
                </div>
                <div className="rounded-lg border border-line/70 bg-bg/60 px-2 py-1.5 sm:px-2.5 sm:py-2">
                  <p className="truncate text-fg">style: refine scroll wave SVG</p>
                  <p className="mt-0.5 text-[9px] text-muted sm:text-[10px]">motion-lab · sample</p>
                </div>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
