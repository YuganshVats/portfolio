import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function revealSplit(element: HTMLElement) {
  const chars = element.querySelectorAll<HTMLElement>("[data-char]");
  if (!chars.length) return;
  gsap.from(chars, {
    yPercent: 110,
    opacity: 0,
    stagger: 0.018,
    duration: 0.85,
    ease: "power4.out",
    scrollTrigger: { trigger: element, start: "top 84%" },
  });
}

export function revealParallax(image: HTMLElement, trigger: HTMLElement) {
  gsap.fromTo(
    image,
    { yPercent: -8 },
    {
      yPercent: 8,
      ease: "none",
      scrollTrigger: { trigger, start: "top bottom", end: "bottom top", scrub: true },
    },
  );
}
