import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { filterSkills, skillFilters, type Skill, type SkillGroup } from "@/data/skills";
import { SkillCard } from "@/components/SkillCard";
import { ParticleCanvas, type ParticleHandle } from "@/components/ParticleCanvas";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Filter = "All" | SkillGroup;

function repeatToFill(items: Skill[], minCount: number): Skill[] {
  if (items.length === 0) return [];
  const repeats = Math.max(2, Math.ceil(minCount / items.length));
  const out: Skill[] = [];
  for (let i = 0; i < repeats; i += 1) {
    out.push(...items);
  }
  return out;
}

function getVisibleCards(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  const bounds = container.getBoundingClientRect();
  return Array.from(container.querySelectorAll<HTMLElement>("[data-skill-card]")).filter((card) => {
    const r = card.getBoundingClientRect();
    return r.right >= bounds.left - 60 && r.left <= bounds.right + 60;
  });
}

export function Skills() {
  const [filter, setFilter] = useState<Filter>("All");
  const [paused, setPaused] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const reduced = useReducedMotion();
  const marqueeWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dust = useRef<ParticleHandle>(null);
  const token = useRef(0);
  const skipEnter = useRef(true);
  const prevHeightRef = useRef<number | null>(null);

  const visible = useMemo(() => filterSkills(filter), [filter]);

  const { topRow, bottomRow, topDuration, bottomDuration } = useMemo(() => {
    const allSkills = filterSkills("All");
    const topBase = allSkills.filter((_, index) => index % 2 === 0);
    const bottomBase = allSkills.filter((_, index) => index % 2 === 1);

    const topFilled = repeatToFill(topBase, 10);
    const bottomFilled = repeatToFill(bottomBase, 10);

    return {
      topRow: topFilled,
      bottomRow: bottomFilled,
      topDuration: `${Math.max(36, topFilled.length * 4.4)}s`,
      bottomDuration: `${Math.max(36, bottomFilled.length * 4.4)}s`,
    };
  }, []);

  useEffect(() => {
    const updatePill = () => {
      const track = trackRef.current;
      const button = track?.querySelector<HTMLElement>(`[data-filter="${filter}"]`);
      if (!track || !button) return;
      const parent = track.getBoundingClientRect();
      const rect = button.getBoundingClientRect();
      setPill({ left: rect.left - parent.left + track.scrollLeft, width: rect.width });
    };
    updatePill();
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [filter]);

  useLayoutEffect(() => {
    if (skipEnter.current) {
      skipEnter.current = false;
      return;
    }
    const my = token.current;
    const wrap = marqueeWrapRef.current;
    setPaused(false);

    if (!wrap) return;

    const cards = getVisibleCards(wrap);
    const nextHeight = wrap.scrollHeight;
    const prevHeight = prevHeightRef.current;
    prevHeightRef.current = null;

    if (reduced) {
      gsap.set(wrap, { clearProps: "height" });
      if (cards.length > 0) {
        gsap.set(cards, { opacity: 1, scale: 1, y: 0, filter: "none" });
      }
      return;
    }

    if (prevHeight !== null && Math.abs(prevHeight - nextHeight) > 2) {
      gsap.fromTo(
        wrap,
        { height: prevHeight },
        {
          height: nextHeight,
          duration: 0.48,
          ease: "power3.out",
          clearProps: "height",
        },
      );
    }

    if (cards.length > 0) {
      gsap.set(cards, { opacity: 0, scale: 0.86, y: 18, filter: "blur(6px)" });
      cards.slice(0, 14).forEach((card) => {
        dust.current?.burstIn(card, card.dataset.color || "#ffffff");
      });
      gsap.to(cards, {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.64,
        stagger: { amount: 0.24, from: "start" },
        delay: 0.08,
        ease: "power4.out",
        clearProps: "transform,filter,opacity",
        onComplete: () => {
          if (my !== token.current) return;
        },
      });
    }
  }, [filter, reduced]);

  const select = (next: Filter) => {
    if (next === filter) return;
    const my = ++token.current;
    const wrap = marqueeWrapRef.current;
    gsap.killTweensOf("[data-skill-card]");
    if (wrap) gsap.killTweensOf(wrap);

    if (!wrap || reduced) {
      setFilter(next);
      return;
    }

    prevHeightRef.current = wrap.offsetHeight;

    // Pause marquee cleanly while cards dissolve
    if (filter === "All") {
      setPaused(true);
    }

    const cards = getVisibleCards(wrap);
    if (cards.length === 0) {
      setFilter(next);
      return;
    }

    cards.slice(0, 16).forEach((card) => {
      dust.current?.burstOut(card, card.dataset.color || "#ffffff");
    });

    const tween = gsap.to(cards, {
      opacity: 0,
      scale: 0.85,
      y: -10,
      filter: "blur(6px)",
      duration: 0.36,
      stagger: { amount: 0.14, from: "center" },
      ease: "power2.inOut",
    });

    void tween.then(() => {
      if (my !== token.current) return;
      setFilter(next);
    });
  };

  const isAll = filter === "All";

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="flex flex-col items-center px-5 text-center md:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">03 / Skills</p>

        {/* Exact centred layout slot where the transformed hollow SKILLS letters appear */}
        <div
          data-skills-heading-slot
          className="relative mx-auto mt-5 h-[72px] w-[288px] sm:h-[115px] sm:w-[460px] md:h-[145px] md:w-[580px] lg:h-[165px] lg:w-[660px]"
        >
          <h2 className="sr-only">SKILLS</h2>
        </div>

        <div
          ref={trackRef}
          data-skills-filters
          className="relative mx-auto mt-8 flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-line bg-card/80 p-1.5 backdrop-blur-md"
          role="tablist"
          aria-label="Filter skills"
        >
          <span
            aria-hidden="true"
            className="absolute top-1.5 h-[calc(100%-12px)] rounded-full bg-fg transition-[left,width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ left: pill.left, width: pill.width }}
          />
          {skillFilters.map((item) => {
            const selected = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                data-filter={item}
                aria-selected={selected}
                className={`relative z-10 shrink-0 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                  selected ? "font-medium text-bg" : "text-muted hover:text-fg"
                }`}
                onClick={() => select(item)}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Marquee when "All" is selected; Centred Static Grid when a category filter is active */}
      <div ref={marqueeWrapRef} data-skills-marquee className="relative mt-10 overflow-hidden py-4 md:mt-12">
        <ParticleCanvas ref={dust} watch={filter} />

        {isAll ? (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-bg to-transparent sm:w-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-bg to-transparent sm:w-20"
            />

            {/* TOP ROW: Right -> Left */}
            <div className="overflow-hidden">
              <div
                className="marquee-track-rtl"
                style={
                  {
                    "--marquee-duration": topDuration,
                    animationPlayState: paused ? "paused" : "running",
                  } as React.CSSProperties
                }
              >
                <div className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4">
                  {topRow.map((skill, idx) => (
                    <SkillCard key={`top-a-${skill.id}-${idx}`} skill={skill} colored={false} />
                  ))}
                </div>
                <div className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4" aria-hidden="true">
                  {topRow.map((skill, idx) => (
                    <SkillCard key={`top-b-${skill.id}-${idx}`} skill={skill} colored={false} />
                  ))}
                </div>
              </div>
            </div>

            {/* BOTTOM ROW: Left -> Right */}
            <div className="mt-3 overflow-hidden sm:mt-4">
              <div
                className="marquee-track-ltr"
                style={
                  {
                    "--marquee-duration": bottomDuration,
                    animationPlayState: paused ? "paused" : "running",
                  } as React.CSSProperties
                }
              >
                <div className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4">
                  {bottomRow.map((skill, idx) => (
                    <SkillCard key={`bot-a-${skill.id}-${idx}`} skill={skill} colored={false} />
                  ))}
                </div>
                <div className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4" aria-hidden="true">
                  {bottomRow.map((skill, idx) => (
                    <SkillCard key={`bot-b-${skill.id}-${idx}`} skill={skill} colored={false} />
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div
            data-skills-static-grid
            className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-3 px-5 sm:gap-4 md:px-10"
          >
            {visible.map((skill) => (
              <SkillCard key={`static-${skill.id}`} skill={skill} colored={true} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
