import { r as gsapWithCSS, t as ScrollTrigger } from "../_libs/gsap.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scrollAnimations-B7NvC0iC.js
gsapWithCSS.registerPlugin(ScrollTrigger);
function revealSplit(element) {
	const chars = element.querySelectorAll("[data-char]");
	if (!chars.length) return;
	gsapWithCSS.from(chars, {
		yPercent: 110,
		opacity: 0,
		stagger: .018,
		duration: .85,
		ease: "power4.out",
		scrollTrigger: {
			trigger: element,
			start: "top 84%"
		}
	});
}
function revealParallax(image, trigger) {
	gsapWithCSS.fromTo(image, { yPercent: -8 }, {
		yPercent: 8,
		ease: "none",
		scrollTrigger: {
			trigger,
			start: "top bottom",
			end: "bottom top",
			scrub: true
		}
	});
}
//#endregion
export { revealParallax, revealSplit };
