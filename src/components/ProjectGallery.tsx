import { useEffect, useMemo, useRef } from "react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { useLenisReady } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = {
  sectionRef: (element: HTMLElement | null) => void;
  setProjectSlot: (index: number, element: HTMLDivElement | null) => void;
  setMeta: (index: number, element: HTMLDivElement | null) => void;
};

export function ProjectGallery({ sectionRef, setProjectSlot, setMeta }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const subtitle = useRef<HTMLParagraphElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const hoveredRef = useRef(false);
  const suppressClickUntilRef = useRef(0);
  const ready = useLenisReady();
  const reduced = useReducedMotion();

  // Duplicate list twice (12 items) for seamless infinite wrapping across all viewport widths
  const carouselItems = useMemo(() => {
    let featuredCursor = 0;
    const primary = projects.map((project) => ({
      key: `primary-${project.slug}`,
      project,
      featuredIndex: project.hero ? featuredCursor++ : null,
    }));
    const clone = projects.map((project) => ({
      key: `clone-${project.slug}`,
      project,
      featuredIndex: null as number | null,
    }));
    return [...primary, ...clone];
  }, []);

  // Heading character animation
  useEffect(() => {
    if (!ready || reduced || !heading.current) return;
    const element = heading.current;
    const sub = subtitle.current;
    let revert = () => {};
    let cancelled = false;

    void (async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const chars = element.querySelectorAll<HTMLElement>("[data-char]");
        gsap.fromTo(
          chars,
          { yPercent: 115, opacity: 0, rotateX: -25 },
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.9,
            stagger: 0.045,
            ease: "power4.out",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
              once: true,
            },
          },
        );

        if (sub) {
          gsap.fromTo(
            sub,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: 0.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 86%",
                once: true,
              },
            },
          );
        }
      });

      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert();
    };
  }, [ready, reduced]);

  // Continuous infinite 3D horizontal carousel + interactive drag, swipe, trackpad & inertia
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const cards = cardRefs.current.filter((el): el is HTMLElement => Boolean(el));
    if (cards.length === 0) return;

    const count = cards.length;
    let cardWidth = cards[0].offsetWidth || 420;
    let gap = window.innerWidth >= 768 ? 32 : 20;
    let step = cardWidth + gap;
    let totalWidth = count * step;

    const wrapOffset = (val: number) => ((val % totalWidth) + totalWidth) % totalWidth;

    const measure = () => {
      cardWidth = cards[0]?.offsetWidth || 420;
      gap = window.innerWidth >= 768 ? 32 : 20;
      step = cardWidth + gap;
      totalWidth = count * step;
    };

    // Start at index 1 (center of the 3 hero-featured cards) so all 3 featured cards are framed cleanly for Hero->Projects dock
    let offset = step;
    let currentSpeed = 0;
    let velocity = 0;
    let dragging = false;
    let pointerId: number | null = null;
    let lastX = 0;
    let lastTime = 0;
    let dragDistance = 0;
    let wheelPauseUntil = 0;
    let active = false;
    let raf = 0;
    let last = performance.now();

    const layout = () => {
      for (let i = 0; i < count; i += 1) {
        const card = cards[i];
        if (!card) continue;

        let rawX = (((i * step - offset) % totalWidth) + totalWidth) % totalWidth;
        if (rawX > totalWidth / 2) rawX -= totalWidth;

        const dist = Math.abs(rawX) / step;
        const t = Math.min(1, dist);
        const scale = 1 - 0.14 * t;
        const z = -90 * t;
        const grayscale = Math.min(1, t * 1.15);
        const brightness = 1 - 0.44 * t;
        const blur = t * 2.4;
        const opacity = 1 - 0.24 * Math.min(1, dist / 1.6);

        card.style.transform = `translate3d(calc(-50% + ${rawX.toFixed(2)}px), 0, ${z.toFixed(1)}px) scale(${scale.toFixed(4)})`;
        card.style.filter = `grayscale(${grayscale.toFixed(3)}) brightness(${brightness.toFixed(3)}) blur(${blur.toFixed(2)}px)`;
        card.style.opacity = `${opacity.toFixed(3)}`;
        card.style.zIndex = `${Math.round(30 - dist * 5)}`;
      }
    };

    layout();

    const onResize = () => {
      measure();
      offset = wrapOffset(offset);
      layout();
    };
    window.addEventListener("resize", onResize);

    // Pointer / Touch Dragging
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      pointerId = e.pointerId;
      lastX = e.clientX;
      lastTime = performance.now();
      dragDistance = 0;
      velocity = 0;
      currentSpeed = 0;
      stage.classList.add("cursor-grabbing");
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging || (pointerId !== null && e.pointerId !== pointerId)) return;
      const now = performance.now();
      const dt = Math.max(0.004, (now - lastTime) / 1000);
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      lastTime = now;

      dragDistance += Math.abs(dx);
      offset = wrapOffset(offset - dx);

      // Exponentially smoothed velocity for natural flick inertia
      const instV = Math.max(-3400, Math.min(3400, -dx / dt));
      velocity = velocity * 0.55 + instV * 0.45;
      layout();
    };

    const endDrag = (e: PointerEvent) => {
      if (!dragging || (pointerId !== null && e.pointerId !== pointerId)) return;
      dragging = false;
      pointerId = null;
      stage.classList.remove("cursor-grabbing");

      // Prevent accidental link click if user dragged
      if (dragDistance > 8) {
        suppressClickUntilRef.current = performance.now() + 200;
      }

      // Discard stale velocity if pointer sat still before release
      if (performance.now() - lastTime > 85) {
        velocity = 0;
      }
    };

    // Trackpad horizontal scroll support
    const onWheel = (e: WheelEvent) => {
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || (e.shiftKey && Math.abs(e.deltaY) > 0);
      if (!isHorizontal) return;
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      offset = wrapOffset(offset + delta * 0.9);
      velocity = Math.max(-1800, Math.min(1800, delta * 6));
      wheelPauseUntil = performance.now() + 650;
      currentSpeed = 0;
      layout();
    };

    stage.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    stage.addEventListener("wheel", onWheel, { passive: false });

    // Only begin continuous automatic movement once #projects is in view (after Hero->Projects image dock)
    const io = new IntersectionObserver(
      (entries) => {
        active = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.25 },
    );
    io.observe(stage);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!dragging) {
        if (Math.abs(velocity) > 6) {
          offset = wrapOffset(offset + velocity * dt);
          velocity *= Math.exp(-3.4 * dt);
          layout();
        } else {
          velocity = 0;
          const canAutoPlay =
            !reduced && active && !hoveredRef.current && now >= wheelPauseUntil;
          const baseSpeed = window.innerWidth >= 768 ? 58 : 44;
          const targetSpeed = canAutoPlay ? baseSpeed : 0;
          currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 4.5);

          if (Math.abs(currentSpeed) > 0.05) {
            offset = wrapOffset(offset + currentSpeed * dt);
            layout();
          }
        }
      }

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);

    return () => {
      io.disconnect();
      window.removeEventListener("resize", onResize);
      stage.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      stage.removeEventListener("wheel", onWheel);
      window.cancelAnimationFrame(raf);
    };
  }, [carouselItems.length, reduced]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="overflow-hidden pb-24 pt-16 md:pb-32 md:pt-24"
    >
      <div className="mb-12 flex flex-col gap-4 px-5 md:mb-16 md:flex-row md:items-end md:justify-between md:px-10">
        <h2
          ref={heading}
          className="overflow-hidden font-display text-section font-medium leading-[0.88] tracking-[-0.045em]"
        >
          {"PROJECTS".split("").map((char, index) => (
            <span key={`${char}-${index}`} className="inline-block overflow-hidden">
              <span data-char className="inline-block">
                {char}
              </span>
            </span>
          ))}
        </h2>
        <p ref={subtitle} className="max-w-xs text-sm text-muted">
          A collection of things I've built, explored, and experimented with.
        </p>
      </div>

      {/* Infinite Horizontal 3D Carousel Stage */}
      <div
        ref={stageRef}
        onMouseEnter={() => {
          hoveredRef.current = true;
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
        }}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          if (performance.now() < suppressClickUntilRef.current) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className="relative h-[370px] w-full cursor-grab select-none overflow-hidden sm:h-[420px] md:h-[470px] lg:h-[500px]"
        style={{ perspective: "1200px", touchAction: "pan-y" }}
      >
        <div className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
          {carouselItems.map((item, idx) => (
            <div
              key={item.key}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="absolute left-1/2 top-0 will-change-transform"
            >
              <ProjectCard
                project={item.project}
                featuredIndex={item.featuredIndex}
                setProjectSlot={setProjectSlot}
                setMeta={setMeta}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
