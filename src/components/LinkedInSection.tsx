import { useEffect, useRef, useState } from "react";
import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import linkedinLogo from "@/assets/logos/linkedin.svg";
import { siteConfig } from "@/config/siteConfig";
import { linkedinPhotos } from "@/data/scrapbookImages";
import { DraggableCard } from "@/components/DraggableCard";
import { HandwrittenHeading } from "@/components/HandwrittenHeading";
import { MagneticButton } from "@/components/MagneticButton";
import { useInView } from "@/hooks/useInView";

const cardBase =
  "rounded-2xl border border-white/10 bg-[#0d1118]/95 p-3.5 text-center shadow-[0_14px_32px_rgba(0,0,0,0.4)] transition-colors duration-300 hover:border-[#0A66C2]/60 sm:p-4 lg:bg-[#0d1118]/88 lg:backdrop-blur-xl";

export function LinkedInSection({ activeOverride }: { activeOverride?: boolean }) {
  const { ref, inView } = useInView<HTMLElement>({ once: true, threshold: 0.18 });
  const stageRef = useRef<HTMLElement | null>(null);
  const active = activeOverride ?? inView;
  const [canDrag, setCanDrag] = useState(false);

  useEffect(() => {
    setCanDrag(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  return (
    <section
      id="linkedin-scene"
      ref={(node) => {
        ref.current = node;
        stageRef.current = node;
      }}
      className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden border-t border-line/60 bg-bg px-4 py-6 sm:px-6 sm:py-10 md:px-10 lg:py-8"
    >
      {/* Subtle LinkedIn blue ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A66C2]/10 blur-[120px]"
      />

      {/* Bigger Draggable Photos (Rectangular + Circle) */}
      {linkedinPhotos.map((photo, index) => (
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
            {/* 1. Profile Card (Top-Left, tilted -4deg) */}
            <motion.article
              drag={canDrag}
              dragConstraints={stageRef}
              dragElastic={0.14}
              dragMomentum={false}
              whileHover={canDrag ? { scale: 1.04, zIndex: 30 } : undefined}
              initial={{ opacity: 0, x: -24, y: 16 }}
              animate={active ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -24, y: 16 }}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{ rotate: canDrag ? -4 : -2 }}
              className={`${cardBase} flex flex-col items-center ${
                canDrag ? "cursor-grab active:cursor-grabbing" : ""
              } lg:pointer-events-auto lg:absolute lg:left-2 lg:top-[14%] lg:w-[255px]`}
            >
              <img
                src={siteConfig.profileImage}
                alt={siteConfig.linkedin.name}
                width={48}
                height={48}
                draggable={false}
                className="h-10 w-10 rounded-full border-2 border-[#0A66C2]/60 object-cover sm:h-12 sm:w-12"
              />
              <div className="mt-2 min-w-0 max-w-full sm:mt-2.5">
                <h4 className="truncate font-display text-sm font-medium text-fg">
                  {siteConfig.linkedin.name}
                </h4>
                <p className="truncate font-mono text-[10px] uppercase tracking-[0.1em] text-[#60a5fa]">
                  Headline Placeholder
                </p>
              </div>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted sm:mt-2 sm:line-clamp-none">
                Editable professional headline & summary.
              </p>
              <a
                href={siteConfig.linkedin.url}
                target="_blank"
                rel="noreferrer"
                onPointerDown={(e) => e.stopPropagation()}
                className="mt-2.5 inline-flex items-center rounded-full border border-[#0A66C2]/50 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-fg transition-colors hover:bg-[#0A66C2] sm:mt-3 sm:px-3 sm:py-1 sm:text-[10px]"
              >
                Connect
              </a>
            </motion.article>

            {/* 2. Experience Card (Top-Right, tilted 4deg) */}
            <motion.article
              drag={canDrag}
              dragConstraints={stageRef}
              dragElastic={0.14}
              dragMomentum={false}
              whileHover={canDrag ? { scale: 1.04, zIndex: 30 } : undefined}
              initial={{ opacity: 0, x: 24, y: 16 }}
              animate={active ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: 24, y: 16 }}
              transition={{ duration: 0.65, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              style={{ rotate: canDrag ? 4 : 2 }}
              className={`${cardBase} flex flex-col items-center ${
                canDrag ? "cursor-grab active:cursor-grabbing" : ""
              } lg:pointer-events-auto lg:absolute lg:right-2 lg:top-[12%] lg:w-[265px]`}
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#0A66C2]/40 bg-[#0A66C2]/15 text-[#60a5fa] sm:h-9 sm:w-9">
                <BriefcaseBusiness size={15} aria-hidden="true" />
              </span>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#60a5fa] sm:mt-2.5">
                Experience
              </p>
              <h4 className="mt-0.5 font-display text-sm font-medium text-fg sm:mt-1">
                Internship Role
              </h4>
              <p className="text-xs text-muted">Company Name Placeholder</p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted/80 sm:mt-2">
                Month Year — Month Year
              </p>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted sm:mt-2 sm:line-clamp-none">
                Short editable description of role and work.
              </p>
            </motion.article>
          </div>

          {/* Central LinkedIn Logo + Handwritten Heading + Connect CTA */}
          <div className="relative z-20 my-2 flex flex-col items-center text-center lg:my-0">
            <motion.img
              src={linkedinLogo}
              alt="LinkedIn"
              width={56}
              height={56}
              initial={{ opacity: 0, scale: 0.75 }}
              animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.75 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-2 h-12 w-12 sm:mb-3 sm:h-14 sm:w-14"
            />
            <HandwrittenHeading
              text="LinkedIn"
              active={active}
              accentColor="#0A66C2"
              showUnderline={false}
              gradientClassName="bg-gradient-to-r from-[#ffffff] via-[#60a5fa] to-[#0A66C2] bg-clip-text text-transparent"
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.5, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 sm:mt-5"
            >
              <MagneticButton
                href={siteConfig.linkedin.url}
                external
                className="!border-[#0A66C2] !bg-[#0A66C2] !text-white hover:!bg-transparent hover:!text-white"
              >
                Connect
              </MagneticButton>
            </motion.div>
          </div>

          {/* Bottom pair on mobile/tablet; absolute scattered on lg+ */}
          <div className="grid w-full grid-cols-2 items-start gap-2.5 sm:gap-4 lg:contents">
            {/* 3. Education Card (Bottom-Left, tilted 3deg) */}
            <motion.article
              drag={canDrag}
              dragConstraints={stageRef}
              dragElastic={0.14}
              dragMomentum={false}
              whileHover={canDrag ? { scale: 1.04, zIndex: 30 } : undefined}
              initial={{ opacity: 0, x: -20, y: 24 }}
              animate={active ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -20, y: 24 }}
              transition={{ duration: 0.65, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ rotate: canDrag ? 3 : 2 }}
              className={`${cardBase} flex flex-col items-center ${
                canDrag ? "cursor-grab active:cursor-grabbing" : ""
              } lg:pointer-events-auto lg:absolute lg:bottom-[10%] lg:left-6 lg:w-[250px]`}
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#0A66C2]/40 bg-[#0A66C2]/15 text-[#60a5fa] sm:h-9 sm:w-9">
                <GraduationCap size={15} aria-hidden="true" />
              </span>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#60a5fa] sm:mt-2.5">
                Education
              </p>
              <h4 className="mt-0.5 font-display text-sm font-medium text-fg sm:mt-1">
                College Placeholder
              </h4>
              <p className="text-xs text-muted">Course or Degree</p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted/80 sm:mt-2">
                Year — Year
              </p>
            </motion.article>

            {/* 4. Certificate Card — Image Only (Bottom-Right, tilted -5deg) */}
            <motion.article
              drag={canDrag}
              dragConstraints={stageRef}
              dragElastic={0.14}
              dragMomentum={false}
              whileHover={canDrag ? { scale: 1.04, zIndex: 30 } : undefined}
              initial={{ opacity: 0, x: 20, y: 24 }}
              animate={active ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: 20, y: 24 }}
              transition={{ duration: 0.65, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
              style={{ rotate: canDrag ? -5 : -2 }}
              className={`rounded-2xl border border-white/10 bg-[#0d1118]/88 p-2 shadow-[0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors duration-300 hover:border-[#0A66C2]/60 sm:p-2.5 ${
                canDrag ? "cursor-grab active:cursor-grabbing" : ""
              } lg:pointer-events-auto lg:absolute lg:bottom-[8%] lg:right-6 lg:w-[255px]`}
            >
              <img
                src="/images/scrap-paper.jpg"
                alt="Certificate"
                draggable={false}
                className="h-auto w-full rounded-xl object-contain"
              />
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
