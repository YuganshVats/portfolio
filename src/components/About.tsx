import { siteConfig } from "@/config/siteConfig";
import { timeline } from "@/data/education";
import { TimelineCard } from "@/components/TimelineCard";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export function About() {
  const copy = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="about" className="relative px-5 py-24 md:px-10 md:py-32">
      <div className="grid items-end gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative mx-auto w-full max-w-sm lg:mx-0">
          <div className="relative rotate-[-6deg] rounded-[28px] border border-line bg-card p-3">
            <img
              src={siteConfig.profileImage}
              alt="Sample photograph. Replace with your portrait."
              width={900}
              height={1200}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[22px] object-cover"
            />
            <span aria-hidden="true" className="absolute -right-3 -top-3 text-pin-warm">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="8" r="4.2" />
                <path d="M12 12.2 13.2 22 12 19.4 10.8 22Z" />
              </svg>
            </span>
          </div>
          <p className="mt-8 font-script text-4xl text-fg/90">a little context</p>
        </div>

        <div ref={copy}>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">02 / About</p>
          <h2 className="mt-3 font-display text-section font-medium leading-[0.9] tracking-[-0.045em]">
            A LITTLE
            <br />
            ABOUT ME.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">{siteConfig.bio}</p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">{siteConfig.about}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {siteConfig.interests.map((interest) => (
              <li key={interest} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Alternating Wavy Timeline — connected to Skills heading via AboutToSkillsWave */}
      <div
        data-about-timeline
        className="relative mx-auto mt-20 max-w-5xl pl-9 md:mt-28 md:pl-0"
      >
        <div className="flex flex-col gap-12 md:gap-20">
          {timeline.map((item) => {
            const isRight = item.side === "right";
            return (
              <div
                key={item.id}
                className={`relative w-full md:w-[44%] ${
                  isRight ? "md:ml-auto" : "md:mr-auto"
                }`}
              >
                <TimelineCard item={item} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
