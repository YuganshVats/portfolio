import { useRef, useState } from "react";
import { motion } from "motion/react";
import instagramLogo from "@/assets/logos/instagram.svg";
import { siteConfig } from "@/config/siteConfig";
import { instagramPhotos } from "@/data/scrapbookImages";
import { DraggableCard } from "@/components/DraggableCard";
import { HandwrittenHeading } from "@/components/HandwrittenHeading";
import { MagneticButton } from "@/components/MagneticButton";
import { MusicPlayer } from "@/components/MusicPlayer";
import { useInView } from "@/hooks/useInView";

export function InstagramSection({ activeOverride }: { activeOverride?: boolean }) {
  const { ref, inView } = useInView<HTMLElement>({ once: true, threshold: 0.18 });
  const stageRef = useRef<HTMLElement | null>(null);
  const active = activeOverride ?? inView;
  const [activeTrack, setActiveTrack] = useState<string | null>(null);
  const [first, second] = siteConfig.tracks;

  return (
    <section
      id="instagram-scene"
      ref={(node) => {
        ref.current = node;
        stageRef.current = node;
      }}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden border-t border-line/60 bg-bg px-5 py-16 md:px-12 md:py-20 lg:h-[100dvh] lg:min-h-[600px] lg:py-8"
    >
      {/* 7 Pinned Draggable Scrapbook Photos */}
      {instagramPhotos.map((photo, index) => (
        <DraggableCard
          key={`${photo.src}-${photo.top ?? photo.bottom}`}
          photo={photo}
          bounds={stageRef}
          active={active}
          index={index}
        />
      ))}

      {/* Central Instagram Logo + Warm Gradient Handwritten Heading + Follow Me */}
      <div className="relative z-20 mx-auto flex max-w-2xl flex-col items-center text-center">
        <motion.img
          src={instagramLogo}
          alt="Instagram"
          width={56}
          height={56}
          initial={{ opacity: 0, scale: 0.75 }}
          animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.75 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-3 h-12 w-12 sm:h-14 sm:w-14"
        />
        <HandwrittenHeading
          text="Instagram"
          active={active}
          accentColor="#fd5949"
          showUnderline={false}
          gradientClassName="bg-gradient-to-r from-[#feda75] via-[#fa7e1e] to-[#d62976] bg-clip-text text-transparent"
        />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.5, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5"
        >
          <MagneticButton href={siteConfig.instagram.url} external>
            Follow Me
          </MagneticButton>
        </motion.div>
      </div>

      {/* Two Compact Draggable Music Players (Bottom-Left & Bottom-Right on lg+, clear of centre) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mt-10 flex w-full max-w-6xl flex-wrap items-center justify-center gap-5 lg:pointer-events-none lg:mt-0"
      >
        {first ? (
          <div className="lg:pointer-events-auto lg:absolute lg:bottom-8 lg:left-[12%]">
            <MusicPlayer
              track={first}
              activeId={activeTrack}
              onActivate={setActiveTrack}
              tilt={-5}
              bounds={stageRef}
            />
          </div>
        ) : null}
        {second ? (
          <div className="lg:pointer-events-auto lg:absolute lg:bottom-8 lg:right-[14%]">
            <MusicPlayer
              track={second}
              activeId={activeTrack}
              onActivate={setActiveTrack}
              tilt={4}
              bounds={stageRef}
            />
          </div>
        ) : null}
      </motion.div>
    </section>
  );
}
