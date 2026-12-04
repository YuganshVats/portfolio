import { useEffect, useState, type RefObject } from "react";
import { motion } from "motion/react";
import type { ScrapPhoto } from "@/data/scrapbookImages";

type Props = {
  photo: ScrapPhoto;
  bounds: RefObject<HTMLElement | null>;
  active?: boolean;
  index?: number;
};

export function DraggableCard({ photo, bounds, active = true, index = 0 }: Props) {
  const [canDrag, setCanDrag] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setCanDrag(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (isMobile && photo.hideOnMobile) {
    return null;
  }

  const top = isMobile && photo.mobileTop !== undefined ? photo.mobileTop : photo.top;
  const bottom = isMobile && photo.mobileBottom !== undefined ? photo.mobileBottom : photo.bottom;
  const left = isMobile && photo.mobileLeft !== undefined ? photo.mobileLeft : photo.left;
  const right = isMobile && photo.mobileRight !== undefined ? photo.mobileRight : photo.right;
  const width = isMobile
    ? `${photo.mobileWidth ?? 116}px`
    : `min(${photo.width}px, 28vw)`;

  return (
    <motion.div
      drag={canDrag}
      dragConstraints={bounds}
      dragElastic={0.16}
      dragMomentum={false}
      initial={{ opacity: 0, scale: 0.88, y: 20 }}
      animate={
        active
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.88, y: 20 }
      }
      transition={{
        duration: 0.65,
        delay: 0.15 + index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group absolute ${canDrag ? "cursor-grab active:cursor-grabbing" : ""}`}
      style={{
        top,
        bottom,
        left,
        right,
        width,
        rotate: photo.rotate,
        zIndex: 4,
      }}
      whileHover={canDrag ? { scale: 1.05, zIndex: 25 } : undefined}
      whileTap={{ scale: 0.98 }}
    >
      <div className="relative">
        {photo.pin ? (
          <span
            aria-hidden="true"
            className={`absolute -top-3 left-1/2 z-10 -translate-x-1/2 ${
              photo.pin === "white"
                ? "text-white"
                : photo.pin === "blue"
                  ? "text-pin"
                  : "text-pin-warm"
            }`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="7" r="3.2" />
              <path d="M12 10.2 13 21 12 18.6 11 21Z" />
            </svg>
          </span>
        ) : null}
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.circle ? photo.width : Math.round(photo.width * 1.25)}
          loading="lazy"
          draggable={false}
          className={`w-full object-cover shadow-[0_22px_50px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] ${
            photo.circle
              ? "aspect-square rounded-full border-2 border-white/30"
              : "rounded-2xl border border-line md:rounded-3xl"
          }`}
          style={photo.circle ? undefined : { aspectRatio: "4 / 5" }}
        />
      </div>
    </motion.div>
  );
}
