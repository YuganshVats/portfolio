import { r as gsapWithCSS, t as ScrollTrigger } from "../_libs/gsap.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/heroTransition-BZ7vx4gE.js
gsapWithCSS.registerPlugin(ScrollTrigger);
function setupHeroTransition(handles) {
	const { stage, inner, hero, heroCopy, projects, images, metas } = handles;
	const heroSlots = handles.heroSlots.filter(Boolean);
	const projectSlots = handles.projectSlots.filter(Boolean);
	if (!images.length || heroSlots.length !== images.length || projectSlots.length !== images.length) return () => {};
	const homes = images.map((img) => ({
		img,
		parent: img.parentNode,
		next: img.nextSibling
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
			img.style.cssText = "position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;border-radius:0;transform:none;opacity:1;z-index:1;pointer-events:none;";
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
	const place = (progress) => {
		const p = gsapWithCSS.utils.clamp(0, 1, progress);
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
			const hover = p < .04 ? hovering[index] || 1 : 1;
			gsapWithCSS.set(img, {
				position: "fixed",
				left: 0,
				top: 0,
				width: to.width,
				height: to.height,
				x: left,
				y: top,
				scaleX: width / to.width * hover,
				scaleY: height / to.height * hover,
				rotation,
				transformOrigin: "left top",
				borderRadius: radiusFrom + (radiusTo - radiusFrom) * p,
				opacity: 1,
				zIndex: 30,
				pointerEvents: "auto"
			});
		});
	};
	const paintCopy = (local, fadeStart) => {
		if (!heroCopy) return;
		const fade = gsapWithCSS.utils.clamp(0, 1, (local - fadeStart) / (1 - fadeStart));
		gsapWithCSS.set(heroCopy, {
			opacity: 1 - fade,
			y: -48 * fade
		});
		metas.forEach((meta, index) => {
			const shown = gsapWithCSS.utils.clamp(0, 1, (local - .42 - index * .06) / .35);
			gsapWithCSS.set(meta, {
				opacity: shown,
				y: 18 * (1 - shown)
			});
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
		metas.forEach((meta) => gsapWithCSS.set(meta, {
			opacity: 1,
			y: 0
		}));
		return () => {
			layer.remove();
		};
	}
	const cleanups = [];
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
	const ctx = gsapWithCSS.context(() => {
		const mm = gsapWithCSS.matchMedia();
		mm.add("(min-width: 768px)", () => {
			const trigger = ScrollTrigger.create({
				trigger: stage,
				start: "top top",
				end: () => `+=${Math.max(inner.scrollHeight - window.innerHeight, window.innerHeight * .8)}`,
				pin: true,
				scrub: .65,
				invalidateOnRefresh: true,
				animation: gsapWithCSS.to(inner, {
					y: () => -Math.max(inner.scrollHeight - window.innerHeight, 0),
					ease: "none"
				}),
				onUpdate: (self) => {
					const total = Math.max(inner.scrollHeight - window.innerHeight, 1);
					const span = Math.max(hero.offsetHeight * .9, 1);
					const local = gsapWithCSS.utils.clamp(0, 1, self.progress * total / span);
					paintCopy(local, .08);
					if (local >= .992) {
						if (!docked) {
							place(1);
							dock();
						}
						return;
					}
					if (docked && local < .96) undock();
					if (!docked) place(local);
				}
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
				scrub: .55,
				invalidateOnRefresh: true,
				onUpdate: (self) => {
					const local = self.progress;
					paintCopy(local, .4);
					if (local >= .992) {
						if (!docked) {
							place(1);
							dock();
						}
						return;
					}
					if (docked && local < .96) undock();
					if (!docked) place(local);
				}
			});
			requestAnimationFrame(() => place(0));
			return () => trigger.kill();
		});
	}, stage);
	const onLoad = () => ScrollTrigger.refresh();
	window.addEventListener("load", onLoad);
	document.fonts?.ready.then(onLoad);
	return () => {
		cleanups.forEach((fn) => fn());
		window.removeEventListener("load", onLoad);
		ctx.revert();
		restore();
		layer.remove();
	};
}
//#endregion
export { setupHeroTransition };
