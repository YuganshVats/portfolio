import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type HeroTransitionHandles = {
  stage: HTMLElement;
  inner: HTMLElement;
  hero: HTMLElement;
  heroCopy: HTMLElement | null;
  projects: HTMLElement;
  heroSlots: HTMLElement[];
  projectSlots: HTMLElement[];
  images: HTMLImageElement[];
  metas: HTMLElement[];
};

type Home = { img: HTMLImageElement; parent: Node; next: ChildNode | null };

export function setupHeroTransition(handles: HeroTransitionHandles) {
  const { stage, inner, hero, heroCopy, projects, images, metas } = handles;
  const heroSlots = handles.heroSlots.filter(Boolean);
  const projectSlots = handles.projectSlots.filter(Boolean);
  if (!images.length || heroSlots.length !== images.length || projectSlots.length !== images.length) {
    return () => {};
  }

  const homes: Home[] = images.map((img) => ({
    img,
    parent: img.parentNode as Node,
    next: img.nextSibling,
  }));

  const layer = document.createElement("div");
  layer.dataset.travelLayer = "true";
  layer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:30;";
  document.body.appendChild(layer);

  let docked = false;
  let hovering = images.map(() => 1);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const restore = () => {
    homes.forEach(({ img, parent, next }) => {
      img.style.cssText = "";
      if (next && next.parentNode === parent) parent.insertBefore(img, next);
      else parent.appendChild(img);
    });
  };

  const dock = () => {
    images.forEach((img, index) => {
      const slot = projectSlots[index];
      if (!slot) return;
      img.style.cssText =
        "position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;border-radius:0;transform:none;opacity:1;z-index:1;pointer-events:none;";
      slot.appendChild(img);
    });
    docked = true;
  };

  const undock = () => {
    images.forEach((img) => {
      img.style.pointerEvents = "auto";
      layer.appendChild(img);
    });
    docked = false;
  };

  const place = (progress: number) => {
    const p = gsap.utils.clamp(0, 1, progress);
    images.forEach((img, index) => {
      const from = heroSlots[index]?.getBoundingClientRect();
      const to = projectSlots[index]?.getBoundingClientRect();
      if (!from || !to || to.width < 2 || from.width < 2) return;
      const rotation = Number(img.dataset.rotation || 0) * (1 - p);
      const radiusFrom = Number(img.dataset.radius || 18);
      const radiusTo = Number(projectSlots[index]?.dataset.radius || 22);
      const width = from.width + (to.width - from.width) * p;
      const height = from.height + (to.height - from.height) * p;
      const left = from.left + (to.left - from.left) * p;
      const top = from.top + (to.top - from.top) * p;
      const hover = p < 0.04 ? hovering[index] || 1 : 1;
      gsap.set(img, {
        position: "fixed",
        left: 0,
        top: 0,
        width: to.width,
        height: to.height,
        x: left,
        y: top,
        scaleX: (width / to.width) * hover,
        scaleY: (height / to.height) * hover,
        rotation,
        transformOrigin: "left top",
        borderRadius: radiusFrom + (radiusTo - radiusFrom) * p,
        opacity: 1,
        zIndex: 30,
        pointerEvents: "auto",
      });
    });
  };

  const paintCopy = (local: number, fadeStart: number) => {
    if (!heroCopy) return;
    const fade = gsap.utils.clamp(0, 1, (local - fadeStart) / (1 - fadeStart));
    gsap.set(heroCopy, { opacity: 1 - fade, y: -48 * fade });
    metas.forEach((meta, index) => {
      const shown = gsap.utils.clamp(0, 1, (local - 0.42 - index * 0.06) / 0.35);
      gsap.set(meta, { opacity: shown, y: 18 * (1 - shown) });
    });
  };

  if (reduced) {
    projectSlots.forEach((slot, index) => {
      const img = images[index];
      if (!slot || !img) return;
      slot.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
      slot.style.backgroundSize = "cover";
      slot.style.backgroundPosition = "center";
    });
    metas.forEach((meta) => gsap.set(meta, { opacity: 1, y: 0 }));
    return () => {
      layer.remove();
    };
  }

  const cleanups: Array<() => void> = [];
  images.forEach((img, index) => {
    const enter = () => {
      hovering[index] = 1.055;
      place(0);
    };
    const leave = () => {
      hovering[index] = 1;
      place(0);
    };
    img.addEventListener("pointerenter", enter);
    img.addEventListener("pointerleave", leave);
    cleanups.push(() => {
      img.removeEventListener("pointerenter", enter);
      img.removeEventListener("pointerleave", leave);
    });
  });

  undock();
  place(0);

  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: stage,
        start: "top top",
        end: () => `+=${Math.max(inner.scrollHeight - window.innerHeight, window.innerHeight * 0.8)}`,
        pin: true,
        scrub: 0.65,
        invalidateOnRefresh: true,
        animation: gsap.to(inner, {
          y: () => -(Math.max(inner.scrollHeight - window.innerHeight, 0)),
          ease: "none",
        }),
        onUpdate: (self) => {
          const total = Math.max(inner.scrollHeight - window.innerHeight, 1);
          const span = Math.max(hero.offsetHeight * 0.9, 1);
          const local = gsap.utils.clamp(0, 1, (self.progress * total) / span);
          paintCopy(local, 0.08);
          if (local >= 0.992) {
            if (!docked) {
              place(1);
              dock();
            }
            return;
          }
          if (docked && local < 0.96) undock();
          if (!docked) place(local);
        },
      });

      requestAnimationFrame(() => {
        place(0);
        ScrollTrigger.refresh();
      });

      return () => {
        trigger.kill();
      };
    });

    mm.add("(max-width: 767px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        endTrigger: projects,
        end: "top 16%",
        scrub: 0.55,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const local = self.progress;
          paintCopy(local, 0.4);
          if (local >= 0.992) {
            if (!docked) {
              place(1);
              dock();
            }
            return;
          }
          if (docked && local < 0.96) undock();
          if (!docked) place(local);
        },
      });
      requestAnimationFrame(() => place(0));
      return () => trigger.kill();
    });
  }, stage);

  const onLoad = () => ScrollTrigger.refresh();
  window.addEventListener("load", onLoad);
  void document.fonts?.ready.then(onLoad);

  return () => {
    cleanups.forEach((fn) => fn());
    window.removeEventListener("load", onLoad);
    ctx.revert();
    restore();
    layer.remove();
  };
}
