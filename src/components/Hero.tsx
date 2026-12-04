import { ArrowDownRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { getFeaturedProjects } from "@/data/projects";
import { HeroInlineImage } from "@/components/HeroInlineImage";
import { MagneticButton } from "@/components/MagneticButton";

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

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col justify-center px-5 pb-16 pt-28 md:h-[100dvh] md:min-h-0 md:px-10 md:pb-10 md:pt-24"
    >
      <div ref={copyRef} className="relative">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            01 — Portfolio
          </span>
          <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            {siteConfig.location}
          </span>
          <span className="font-script text-2xl text-fg/80">hello</span>
        </div>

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
            <span className="italic text-muted">Yugansh.</span>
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

        <div className="mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-muted md:text-[15px]">{siteConfig.bio}</p>
          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton href="#projects">Explore My Work</MagneticButton>
            <MagneticButton href="#connect" variant="outline">
              Let's Connect
            </MagneticButton>
          </div>
        </div>

        <div className="mt-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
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
