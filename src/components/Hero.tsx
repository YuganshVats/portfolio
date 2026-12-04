import { ArrowDownRight } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "@/config/siteConfig";
import { getFeaturedProjects } from "@/data/projects";
import { HeroInlineImage } from "@/components/HeroInlineImage";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const slotSizes = [
  "mx-[0.12em] h-[62px] w-[92px] sm:h-[88px] sm:w-[132px] md:h-[108px] md:w-[164px]",
  "mx-[0.12em] h-[84px] w-[66px] sm:h-[112px] sm:w-[88px] md:h-[136px] md:w-[104px]",
  "mx-[0.12em] h-[58px] w-[88px] sm:h-[78px] sm:w-[124px] md:h-[92px] md:w-[142px]",
];

type Props = {
  heroRef: (element: HTMLElement | null) => void;
  copyRef: (element: HTMLDivElement | null) => void;
  setHeroSlot: (index: number, element: HTMLSpanElement | null) => void;
  setImage: (index: number, element: HTMLImageElement | null) => void;
};

export function Hero({ heroRef, copyRef, setHeroSlot, setImage }: Props) {
  const featured = getFeaturedProjects();
  const reduced = useReducedMotion();

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col justify-center px-5 pb-12 pt-24 md:h-[100dvh] md:min-h-0 md:px-10 md:pb-10 md:pt-20"
    >
      <div ref={copyRef} className="relative">
        <h1 className="max-w-[78rem] font-display text-display font-medium leading-[0.9] tracking-[-0.045em] text-fg">
          <span className="block">
            Hi, I'm{" "}
            <HeroInlineImage
              src={siteConfig.profileImage}
              alt="Sample portrait placeholder. Replace with your photo."
              width={900}
              height={1200}
              rotation={-7}
              radius={18}
              className="mx-[0.15em] h-[72px] w-[56px] sm:h-[96px] sm:w-[74px] md:h-[118px] md:w-[90px]"
            />{" "}
            <span
              data-hero-name
              className="relative inline-block pb-2 font-script text-[1.15em] font-normal leading-none tracking-normal text-fg"
            >
              Yugansh Vats
              <svg
                aria-hidden="true"
                viewBox="0 0 260 18"
                fill="none"
                className="pointer-events-none absolute -bottom-0.5 left-0 h-[0.22em] w-full overflow-visible"
              >
                <motion.path
                  d="M 4 12 Q 76 3, 146 10 T 256 6"
                  stroke="currentColor"
                  strokeOpacity={0.85}
                  strokeWidth={3}
                  strokeLinecap="round"
                  initial={reduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    pathLength: { duration: reduced ? 0 : 0.9, delay: reduced ? 0 : 1.55, ease: [0.16, 1, 0.3, 1] },
                    opacity: { duration: reduced ? 0 : 0.25, delay: reduced ? 0 : 1.55 },
                  }}
                />
              </svg>
            </span>
          </span>
          <span className="mt-1 block md:mt-2">
            I design, develop & build{" "}
            {featured[0] ? (
              <HeroInlineImage
                src={featured[0].image}
                alt={featured[0].imageAlt}
                width={featured[0].width}
                height={featured[0].height}
                rotation={featured[0].hero?.rotation ?? 0}
                radius={featured[0].hero?.radius ?? 16}
                className={slotSizes[0] ?? ""}
                slotRef={(element) => setHeroSlot(0, element)}
                imgRef={(element) => setImage(0, element)}
                traveling
              />
            ) : null}
          </span>
          <span className="mt-1 block md:mt-2">
            digital experiences that{" "}
            {featured[1] ? (
              <HeroInlineImage
                src={featured[1].image}
                alt={featured[1].imageAlt}
                width={featured[1].width}
                height={featured[1].height}
                rotation={featured[1].hero?.rotation ?? 0}
                radius={featured[1].hero?.radius ?? 16}
                className={slotSizes[1] ?? ""}
                slotRef={(element) => setHeroSlot(1, element)}
                imgRef={(element) => setImage(1, element)}
                traveling
              />
            ) : null}
          </span>
          <span className="mt-1 block md:mt-2">
            make ideas come{" "}
            {featured[2] ? (
              <HeroInlineImage
                src={featured[2].image}
                alt={featured[2].imageAlt}
                width={featured[2].width}
                height={featured[2].height}
                rotation={featured[2].hero?.rotation ?? 0}
                radius={featured[2].hero?.radius ?? 16}
                className={slotSizes[2] ?? ""}
                slotRef={(element) => setHeroSlot(2, element)}
                imgRef={(element) => setImage(2, element)}
                traveling
              />
            ) : null}{" "}
            alive.
          </span>
        </h1>

        <div className="mt-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted md:mt-12">
          <ArrowDownRight className="arrow-bob" size={16} aria-hidden="true" />
          Scroll to see the work move
        </div>

        <span
          aria-hidden="true"
          className="absolute -top-2 right-[8%] hidden text-pin md:block"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.5 2.2a2.2 2.2 0 0 0-3.1 2.1c0 .3.06.6.16.86L9.2 8.4 6.4 7.2a1 1 0 0 0-1.3.4l-.7 1.3a1 1 0 0 0 .2 1.2l2.6 2.2-.2 3.2a1 1 0 0 0 .5 1l1.4.7 2.4-4.6 3.1 1.4c.2.5.7.9 1.3.9a2.2 2.2 0 0 0 1.6-3.7 2.2 2.2 0 0 0-2.8-.8Z" />
            <path d="M11.2 14.6 9.4 21" stroke="currentColor" strokeWidth="1.4" fill="none" />
          </svg>
        </span>
      </div>
    </section>
  );
}
