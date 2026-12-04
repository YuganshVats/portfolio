import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLenisReady } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type LetterSpec = {
  id: string;
  d: string;
};

const SKILLS_VIEWBOX_W = 544;

const SKILLS_LETTERS: LetterSpec[] = [
  {
    id: "S1",
    d: "M 6 88 C 6 114, 22 128, 48 128 C 74 128, 92 114, 92 90 C 92 70, 76 60, 50 54 C 32 50, 26 44, 26 36 C 26 28, 34 24, 48 24 C 60 24, 68 29, 68 38 L 86 38 C 86 16, 70 8, 48 8 C 22 8, 8 20, 8 40 C 8 58, 22 66, 48 72 C 66 76, 72 82, 72 92 C 72 102, 62 108, 48 108 C 32 108, 24 100, 24 88 Z",
  },
  {
    id: "K",
    d: "M 112 8 L 136 8 L 136 56 L 172 8 L 200 8 L 158 64 L 202 128 L 172 128 L 142 82 L 136 90 L 136 128 L 112 128 Z",
  },
  {
    id: "I",
    d: "M 220 8 L 246 8 L 246 128 L 220 128 Z",
  },
  {
    id: "L1",
    d: "M 268 8 L 294 8 L 294 104 L 342 104 L 342 128 L 268 128 Z",
  },
  {
    id: "L2",
    d: "M 360 8 L 386 8 L 386 104 L 434 104 L 434 128 L 360 128 Z",
  },
  {
    id: "S2",
    d: "M 452 88 C 452 114, 468 128, 494 128 C 520 128, 538 114, 538 90 C 538 70, 522 60, 496 54 C 478 50, 472 44, 472 36 C 472 28, 480 24, 494 24 C 506 24, 514 29, 514 38 L 532 38 C 532 16, 516 8, 494 8 C 468 8, 454 20, 454 40 C 454 58, 468 66, 494 72 C 512 76, 518 82, 518 92 C 518 102, 508 108, 494 108 C 478 108, 470 100, 470 88 Z",
  },
];

type Geometry = {
  key: string;
  width: number;
  height: number;
  waveD: string;
  slotX: number;
  slotY: number;
  slotScale: number;
  isDesktop: boolean;
};

function smoothSegment(x1: number, y1: number, x2: number, y2: number) {
  const midY = (y1 + y2) / 2;
  return `C ${x1.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export function AboutToSkillsWave({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const waveGroupRef = useRef<SVGGElement>(null);
  const wavePathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const skillsGroupRef = useRef<SVGGElement>(null);
  const letterRefs = useRef<(SVGPathElement | null)[]>([]);
  const [geom, setGeom] = useState<Geometry | null>(null);
  const ready = useLenisReady();
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const measure = () => {
      const rootRect = root.getBoundingClientRect();
      const tl = root.querySelector<HTMLElement>("[data-about-timeline]");
      const school = root.querySelector<HTMLElement>("[data-timeline-card='school']");
      const college = root.querySelector<HTMLElement>("[data-timeline-card='college']");
      const intern = root.querySelector<HTMLElement>("[data-timeline-card='internship']");
      const slot = root.querySelector<HTMLElement>("[data-skills-heading-slot]");

      if (!tl || !school || !college || !intern || !slot) return;

      const rel = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        return {
          left: r.left - rootRect.left,
          top: r.top - rootRect.top,
          bottom: r.bottom - rootRect.top,
          width: r.width,
          height: r.height,
          cx: r.left - rootRect.left + r.width / 2,
          cy: r.top - rootRect.top + r.height / 2,
        };
      };

      const tlR = rel(tl);
      const schoolR = rel(school);
      const collegeR = rel(college);
      const internR = rel(intern);
      const slotR = rel(slot);

      const slotScale = slotR.width / SKILLS_VIEWBOX_W;
      const isDesktop = window.innerWidth >= 768;

      const targetX = slotR.cx;
      const targetY = slotR.top + 8;

      let waveD = "";
      if (isDesktop) {
        const centerX = tlR.cx;
        const amp = Math.min(86, Math.max(44, tlR.width * 0.08));
        const p0 = { x: centerX, y: tlR.top - 52 };
        const p1 = { x: centerX - amp, y: schoolR.cy };
        const p2 = { x: centerX + amp, y: collegeR.cy };
        const p3 = { x: centerX - amp, y: internR.cy };
        const p4 = { x: targetX, y: targetY };

        waveD = [
          `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`,
          smoothSegment(p0.x, p0.y, p1.x, p1.y),
          smoothSegment(p1.x, p1.y, p2.x, p2.y),
          smoothSegment(p2.x, p2.y, p3.x, p3.y),
          smoothSegment(p3.x, p3.y, p4.x, p4.y),
        ].join(" ");
      } else {
        const gutterX = tlR.left + 14;
        const p0 = { x: gutterX, y: tlR.top - 28 };
        const p1 = { x: gutterX + 9, y: schoolR.cy };
        const p2 = { x: gutterX - 9, y: collegeR.cy };
        const p3 = { x: gutterX + 9, y: internR.cy };
        const p4 = { x: targetX, y: targetY };

        waveD = [
          `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`,
          smoothSegment(p0.x, p0.y, p1.x, p1.y),
          smoothSegment(p1.x, p1.y, p2.x, p2.y),
          smoothSegment(p2.x, p2.y, p3.x, p3.y),
          smoothSegment(p3.x, p3.y, p4.x, p4.y),
        ].join(" ");
      }

      const key = `${Math.round(rootRect.width)}x${Math.round(rootRect.height)}:${Math.round(slotR.left)},${Math.round(slotR.top)}`;
      setGeom((prev) =>
        prev?.key === key
          ? prev
          : {
              key,
              width: rootRect.width,
              height: rootRect.height,
              waveD,
              slotX: slotR.left,
              slotY: slotR.top,
              slotScale,
              isDesktop,
            },
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    if (!ready || !geom || !rootRef.current || !wavePathRef.current) return;

    const root = rootRef.current;
    const waveGroup = waveGroupRef.current;
    const wavePath = wavePathRef.current;
    const dot = dotRef.current;
    const letters = letterRefs.current.filter((el): el is SVGPathElement => Boolean(el));

    const school = root.querySelector<HTMLElement>("[data-timeline-card='school']");
    const college = root.querySelector<HTMLElement>("[data-timeline-card='college']");
    const intern = root.querySelector<HTMLElement>("[data-timeline-card='internship']");
    const skillsFilters = root.querySelector<HTMLElement>("[data-skills-filters]");
    const skillsMarquee = root.querySelector<HTMLElement>("[data-skills-marquee]");

    const waveLen = wavePath.getTotalLength();
    const letterLens = letters.map((el) => el.getTotalLength());
    if (!waveLen || waveLen <= 0) return;

    if (reduced) {
      if (waveGroup) waveGroup.style.opacity = "0";
      letters.forEach((el, idx) => {
        el.style.strokeDasharray = `${letterLens[idx]}`;
        el.style.strokeDashoffset = "0";
      });
      return;
    }

    let revert = () => {};
    let cancelled = false;

    void (async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        // State 1: Wave starts hidden (full dashoffset)
        gsap.set(wavePath, {
          strokeDasharray: waveLen,
          strokeDashoffset: waveLen,
        });
        if (waveGroup) gsap.set(waveGroup, { opacity: 1 });
        if (dot) gsap.set(dot, { opacity: 0 });

        // State 2: SKILLS letter outlines start hidden
        letters.forEach((el, idx) => {
          gsap.set(el, {
            strokeDasharray: letterLens[idx],
            strokeDashoffset: letterLens[idx],
          });
        });

        const isDesktop = window.innerWidth >= 768;
        if (school) gsap.set(school, { opacity: 0, y: 24, x: isDesktop ? -24 : 0, scale: 0.95 });
        if (college) gsap.set(college, { opacity: 0, y: 24, x: isDesktop ? 24 : 0, scale: 0.95 });
        if (intern) gsap.set(intern, { opacity: 0, y: 24, x: isDesktop ? -24 : 0, scale: 0.95 });
        if (skillsFilters) gsap.set(skillsFilters, { opacity: 0, y: 14 });
        if (skillsMarquee) gsap.set(skillsMarquee, { opacity: 0, y: 22 });

        const tlEl = root.querySelector<HTMLElement>("[data-about-timeline]");
        const slotEl = root.querySelector<HTMLElement>("[data-skills-heading-slot]");
        if (!tlEl || !slotEl) return;

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: tlEl,
            start: "top 70%",
            endTrigger: skillsMarquee ?? slotEl,
            end: skillsMarquee ? "top 55%" : "bottom 25%",
            scrub: 1.35,
            refreshPriority: -1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (!dot) return;
              const p = self.progress;
              if (p > 0.01 && p <= 0.6) {
                const wp = Math.min(1, p / 0.6);
                const pt = wavePath.getPointAtLength(wp * waveLen);
                dot.setAttribute("cx", `${pt.x}`);
                dot.setAttribute("cy", `${pt.y}`);
                dot.style.opacity = "1";
              } else if (p > 0.6 && p < 0.88) {
                const lp = (p - 0.6) / (0.88 - 0.6);
                const idx = Math.min(letters.length - 1, Math.floor(lp * letters.length));
                const localP = Math.min(1, lp * letters.length - idx);
                const activeLetter = letters[idx];
                if (activeLetter) {
                  const pt = activeLetter.getPointAtLength(localP * letterLens[idx]);
                  dot.setAttribute("cx", `${geom.slotX + pt.x * geom.slotScale}`);
                  dot.setAttribute("cy", `${geom.slotY + pt.y * geom.slotScale}`);
                  dot.style.opacity = "1";
                }
              } else {
                dot.style.opacity = "0";
              }
            },
          },
        });

        // 0.00 -> 0.60: Wave grows progressively with scroll through About Me towards Skills centre
        timeline.to(wavePath, { strokeDashoffset: 0, duration: 0.6, ease: "none" }, 0);

        // Timeline cards reveal BEFORE the glowing dot reaches each card's center
        if (school) {
          timeline.to(school, { opacity: 1, y: 0, x: 0, scale: 1, duration: 0.08, ease: "power2.out" }, 0);
        }
        if (college) {
          timeline.to(college, { opacity: 1, y: 0, x: 0, scale: 1, duration: 0.1, ease: "power2.out" }, 0.14);
        }
        if (intern) {
          timeline.to(intern, { opacity: 1, y: 0, x: 0, scale: 1, duration: 0.1, ease: "power2.out" }, 0.3);
        }

        // 0.56 -> 0.88: Hollow SKILLS letter outlines draw sequentially as wave transforms into them
        const letterStep = 0.32 / letters.length;
        letters.forEach((el, idx) => {
          timeline.to(
            el,
            { strokeDashoffset: 0, duration: letterStep * 1.25, ease: "power1.inOut" },
            0.56 + idx * letterStep,
          );
        });

        // 0.66 -> 0.88: Travelling wave fades away cleanly so SKILLS stands alone
        if (waveGroup) {
          timeline.to(waveGroup, { opacity: 0, duration: 0.22, ease: "power2.out" }, 0.66);
        }

        // 0.80 -> 1.00: Filters and marquee reveal progressively as user reaches Skills
        if (skillsFilters) {
          timeline.to(skillsFilters, { opacity: 1, y: 0, duration: 0.14, ease: "power2.out" }, 0.8);
        }
        if (skillsMarquee) {
          timeline.to(skillsMarquee, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }, 0.84);
        }
      }, root);

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      const t1 = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 300);
      revert = () => {
        window.clearTimeout(t1);
        ctx.revert();
      };
    })();

    return () => {
      cancelled = true;
      revert();
    };
  }, [geom, ready, reduced]);

  return (
    <div ref={rootRef} className="relative overflow-x-clip">
      {children}

      {geom ? (
        <svg
          data-about-skills-svg
          aria-hidden="true"
          width={geom.width}
          height={geom.height}
          viewBox={`0 0 ${geom.width} ${geom.height}`}
          className="pointer-events-none absolute inset-0 z-20 overflow-visible"
        >
          <defs>
            <filter id="wave-glow" x="-120%" y="-120%" width="340%" height="340%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* GROUP 1: Scroll-drawn About Wave (disappears after transformation) */}
          <g ref={waveGroupRef}>
            <path
              data-wave-path
              ref={wavePathRef}
              d={geom.waveD}
              fill="none"
              stroke="#ffffff"
              strokeOpacity={0.9}
              strokeWidth={geom.isDesktop ? 2.5 : 2}
              strokeLinecap="round"
              filter="url(#wave-glow)"
            />
          </g>

          {/* Glowing traveller dot */}
          <circle
            ref={dotRef}
            r={5}
            fill="#ffffff"
            filter="url(#wave-glow)"
            style={{ opacity: 0 }}
          />

          {/* GROUP 2: Independent Centred Hollow SKILLS Typography */}
          <g
            ref={skillsGroupRef}
            transform={`translate(${geom.slotX}, ${geom.slotY}) scale(${geom.slotScale})`}
          >
            {SKILLS_LETTERS.map((letter, idx) => (
              <path
                key={letter.id}
                ref={(el) => {
                  letterRefs.current[idx] = el;
                }}
                d={letter.d}
                fill="none"
                stroke="#ffffff"
                strokeOpacity={0.95}
                strokeWidth={Math.max(1.8, 2.4 / Math.max(0.5, geom.slotScale))}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </g>
        </svg>
      ) : null}
    </div>
  );
}
