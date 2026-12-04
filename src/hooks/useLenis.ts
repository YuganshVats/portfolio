import { createContext, useContext } from "react";
import type Lenis from "lenis";

export const LenisReadyContext = createContext(false);

let instance: Lenis | null = null;

export function setLenisInstance(next: Lenis | null) {
  instance = next;
}

export function getLenis() {
  return instance;
}

export function useLenisReady() {
  return useContext(LenisReadyContext);
}

export function scrollToTarget(target: string | number | HTMLElement, offset = 0) {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.15 });
    return;
  }
  if (typeof target === "string") {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

export function scrollToSection(id: string) {
  if (id === "home" || id === "top") {
    scrollToTarget(0);
    return;
  }
  if (id === "projects") {
    const stage = document.getElementById("work-stage");
    const hero = document.getElementById("hero");
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (stage && hero && desktop && !reduced) {
      scrollToTarget(stage.offsetTop + hero.offsetHeight * 0.92);
      return;
    }
  }
  const node = document.getElementById(id);
  if (node) scrollToTarget(node, -12);
}
