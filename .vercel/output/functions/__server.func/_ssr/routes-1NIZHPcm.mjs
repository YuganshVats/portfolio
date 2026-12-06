import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Y as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as ArrowUpRight, T as ArrowDownRight, a as School, b as BriefcaseBusiness, f as GraduationCap, g as ExternalLink, i as Star, o as Play, p as GitCommitHorizontal, s as Pause, u as Landmark, v as ChevronDown } from "../_libs/lucide-react.mjs";
import { i as AnimatePresence, n as useMotionValue, t as useSpring } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { i as useReducedMotion, o as getLenis, r as siteConfig, s as scrollToSection, u as useLenisReady } from "./router-CUwGLJNP.mjs";
import { a as github_default, c as projects, l as useInView, n as MagneticButton, o as instagram_default, r as getFeaturedProjects, s as linkedin_default, t as Footer } from "./projects-BBcVAKXQ.mjs";
import { r as gsapWithCSS } from "../_libs/gsap.mjs";
import { _ as siPython, a as siFigma, b as siTypescript, c as siGithub, d as siMongodb, f as siMysql, g as siPostman, h as siOpenjdk, i as siExpress, l as siHtml5, m as siNodedotjs, n as siCplusplus, o as siFirebase, p as siNextdotjs, r as siCss, s as siGit, t as siBootstrap, u as siJavascript, v as siReact, y as siTailwindcss } from "../_libs/simple-icons.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-1NIZHPcm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var timeline = [
	{
		id: "school",
		label: "Schooling",
		institution: "Daya Wati Modi Public School, Modinagar",
		role: "Education details / Qualification",
		duration: "Year — Year",
		description: "Add details about your schooling, stream, and key subjects.",
		icon: "school",
		logo: "/images/logos/dwmps.png",
		side: "left"
	},
	{
		id: "college",
		label: "College",
		institution: "SRM, Modinagar",
		role: "Course or Qualification",
		duration: "Year — Year",
		description: "Add details about your degree, coursework, and academic focus.",
		icon: "college",
		logo: "/images/logos/srm.png",
		side: "right"
	},
	{
		id: "internship",
		label: "Internship",
		institution: "Company Name",
		role: "Role / Position",
		duration: "Month Year — Month Year",
		description: "Add a short description of what you built, learned, and contributed.",
		icon: "internship",
		logo: "/images/logos/company-placeholder.svg",
		side: "left"
	}
];
var icons = {
	school: School,
	college: GraduationCap,
	internship: Landmark
};
function TimelineCard({ item }) {
	const Icon = icons[item.icon];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		"data-timeline-card": item.id,
		tabIndex: 0,
		className: "group relative overflow-hidden rounded-3xl border border-line bg-card p-6 outline-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-pin/50 hover:shadow-[0_14px_44px_rgba(47,111,237,0.18)] focus-visible:-translate-y-1.5 focus-visible:border-pin/50 focus-visible:shadow-[0_14px_44px_rgba(47,111,237,0.18)] md:p-7",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			className: "pointer-events-none absolute inset-0 bg-gradient-to-br from-pin/20 via-pin-warm/10 to-transparent opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-focus-visible:opacity-100"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 text-fg/85 transition-colors duration-300 group-hover:text-fg group-focus-visible:text-fg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors duration-300 group-hover:text-fg/90",
						children: item.label
					}), item.logo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: item.logo,
						alt: `${item.institution} logo`,
						className: "h-14 w-14 shrink-0 object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 sm:h-16 sm:w-16",
						loading: "lazy"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-flex h-12 w-12 shrink-0 items-center justify-center text-fg/80 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:text-fg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							size: 26,
							strokeWidth: 1.6,
							"aria-hidden": "true"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-6 font-display text-2xl tracking-tight text-fg",
					children: item.institution
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-fg/80 transition-colors duration-300 group-hover:text-fg",
					children: item.role
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors duration-300 group-hover:text-fg/85",
					children: item.duration
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-fg/90",
					children: item.description
				})
			]
		})]
	});
}
var ease$1 = [
	.16,
	1,
	.3,
	1
];
function About() {
	const { ref: introRef, inView } = useInView({
		once: true,
		threshold: .16
	});
	const reduced = useReducedMotion();
	const visible = inView || reduced;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "about",
		className: "relative px-5 py-24 md:px-10 md:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: introRef,
			className: "grid items-end gap-12 lg:grid-cols-[0.8fr_1.2fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto w-full max-w-sm lg:mx-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: reduced ? false : {
						opacity: 0,
						y: 28,
						rotate: -9,
						scale: .96
					},
					animate: visible ? {
						opacity: 1,
						y: 0,
						rotate: -6,
						scale: 1
					} : {
						opacity: 0,
						y: 28,
						rotate: -9,
						scale: .96
					},
					whileHover: reduced ? void 0 : {
						scale: 1.02,
						rotate: -3
					},
					transition: {
						duration: reduced ? 0 : .85,
						ease: ease$1
					},
					className: "relative rounded-[28px] border border-line bg-card p-3 transition-colors duration-300 hover:border-white/25",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: siteConfig.profileImage,
						alt: "Sample photograph. Replace with your portrait.",
						width: 900,
						height: 1200,
						loading: "lazy",
						className: "aspect-[4/5] w-full rounded-[22px] object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
						"aria-hidden": "true",
						initial: reduced ? false : {
							opacity: 0,
							scale: .6
						},
						animate: visible ? {
							opacity: 1,
							scale: 1
						} : {
							opacity: 0,
							scale: .6
						},
						transition: {
							duration: reduced ? 0 : .5,
							delay: reduced ? 0 : .25,
							ease: ease$1
						},
						className: "absolute -right-3 -top-3 text-pin-warm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							width: "34",
							height: "34",
							viewBox: "0 0 24 24",
							fill: "currentColor",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "12",
								cy: "8",
								r: "4.2"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 12.2 13.2 22 12 19.4 10.8 22Z" })]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
					initial: reduced ? false : {
						opacity: 0,
						y: 14
					},
					animate: visible ? {
						opacity: 1,
						y: 0
					} : {
						opacity: 0,
						y: 14
					},
					transition: {
						duration: reduced ? 0 : .7,
						delay: reduced ? 0 : .28,
						ease: ease$1
					},
					className: "mt-8 font-script text-4xl text-fg/90",
					children: "a little context"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h2, {
					initial: reduced ? false : {
						opacity: 0,
						y: 24
					},
					animate: visible ? {
						opacity: 1,
						y: 0
					} : {
						opacity: 0,
						y: 24
					},
					transition: {
						duration: reduced ? 0 : .8,
						delay: reduced ? 0 : .08,
						ease: ease$1
					},
					className: "font-display text-section font-medium leading-[0.9] tracking-[-0.045em]",
					children: [
						"A LITTLE",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg/90",
							children: "ABOUT ME."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
					initial: reduced ? false : {
						opacity: 0,
						y: 20
					},
					animate: visible ? {
						opacity: 1,
						y: 0
					} : {
						opacity: 0,
						y: 20
					},
					transition: {
						duration: reduced ? 0 : .75,
						delay: reduced ? 0 : .22,
						ease: ease$1
					},
					className: "mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg",
					children: siteConfig.bio
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
					initial: reduced ? false : {
						opacity: 0,
						y: 20
					},
					animate: visible ? {
						opacity: 1,
						y: 0
					} : {
						opacity: 0,
						y: 20
					},
					transition: {
						duration: reduced ? 0 : .75,
						delay: reduced ? 0 : .32,
						ease: ease$1
					},
					className: "mt-4 max-w-xl text-sm leading-relaxed text-muted",
					children: siteConfig.about
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.ul, {
					initial: reduced ? false : {
						opacity: 0,
						y: 16
					},
					animate: visible ? {
						opacity: 1,
						y: 0
					} : {
						opacity: 0,
						y: 16
					},
					transition: {
						duration: reduced ? 0 : .7,
						delay: reduced ? 0 : .4,
						ease: ease$1
					},
					className: "mt-6 flex flex-wrap gap-2",
					children: siteConfig.interests.map((interest) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:text-fg",
						children: interest
					}, interest))
				})
			] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-about-timeline": true,
			className: "relative mx-auto mt-20 max-w-5xl pl-9 md:mt-28 md:pl-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-12 md:gap-20",
				children: timeline.map((item) => {
					const isRight = item.side === "right";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `relative w-full md:w-[44%] ${isRight ? "md:ml-auto" : "md:mr-auto"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimelineCard, { item })
					}, item.id);
				})
			})
		})]
	});
}
var SKILLS_VIEWBOX_W = 544;
var SKILLS_LETTERS = [
	{
		id: "S1",
		d: "M 6 88 C 6 114, 22 128, 48 128 C 74 128, 92 114, 92 90 C 92 70, 76 60, 50 54 C 32 50, 26 44, 26 36 C 26 28, 34 24, 48 24 C 60 24, 68 29, 68 38 L 86 38 C 86 16, 70 8, 48 8 C 22 8, 8 20, 8 40 C 8 58, 22 66, 48 72 C 66 76, 72 82, 72 92 C 72 102, 62 108, 48 108 C 32 108, 24 100, 24 88 Z"
	},
	{
		id: "K",
		d: "M 112 8 L 136 8 L 136 56 L 172 8 L 200 8 L 158 64 L 202 128 L 172 128 L 142 82 L 136 90 L 136 128 L 112 128 Z"
	},
	{
		id: "I",
		d: "M 220 8 L 246 8 L 246 128 L 220 128 Z"
	},
	{
		id: "L1",
		d: "M 268 8 L 294 8 L 294 104 L 342 104 L 342 128 L 268 128 Z"
	},
	{
		id: "L2",
		d: "M 360 8 L 386 8 L 386 104 L 434 104 L 434 128 L 360 128 Z"
	},
	{
		id: "S2",
		d: "M 452 88 C 452 114, 468 128, 494 128 C 520 128, 538 114, 538 90 C 538 70, 522 60, 496 54 C 478 50, 472 44, 472 36 C 472 28, 480 24, 494 24 C 506 24, 514 29, 514 38 L 532 38 C 532 16, 516 8, 494 8 C 468 8, 454 20, 454 40 C 454 58, 468 66, 494 72 C 512 76, 518 82, 518 92 C 518 102, 508 108, 494 108 C 478 108, 470 100, 470 88 Z"
	}
];
function smoothSegment(x1, y1, x2, y2) {
	const midY = (y1 + y2) / 2;
	return `C ${x1.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}
function AboutToSkillsWave({ children }) {
	const rootRef = (0, import_react.useRef)(null);
	const waveGroupRef = (0, import_react.useRef)(null);
	const wavePathRef = (0, import_react.useRef)(null);
	const dotRef = (0, import_react.useRef)(null);
	const skillsGroupRef = (0, import_react.useRef)(null);
	const letterRefs = (0, import_react.useRef)([]);
	const [geom, setGeom] = (0, import_react.useState)(null);
	const ready = useLenisReady();
	const reduced = useReducedMotion();
	(0, import_react.useEffect)(() => {
		const root = rootRef.current;
		if (!root) return;
		const measure = () => {
			const rootRect = root.getBoundingClientRect();
			const tl = root.querySelector("[data-about-timeline]");
			const school = root.querySelector("[data-timeline-card='school']");
			const college = root.querySelector("[data-timeline-card='college']");
			const intern = root.querySelector("[data-timeline-card='internship']");
			const slot = root.querySelector("[data-skills-heading-slot]");
			if (!tl || !school || !college || !intern || !slot) return;
			const rel = (el) => {
				const r = el.getBoundingClientRect();
				return {
					left: r.left - rootRect.left,
					top: r.top - rootRect.top,
					bottom: r.bottom - rootRect.top,
					width: r.width,
					height: r.height,
					cx: r.left - rootRect.left + r.width / 2,
					cy: r.top - rootRect.top + r.height / 2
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
				const amp = Math.min(86, Math.max(44, tlR.width * .08));
				const p0 = {
					x: centerX,
					y: tlR.top - 52
				};
				const p1 = {
					x: centerX - amp,
					y: schoolR.cy
				};
				const p2 = {
					x: centerX + amp,
					y: collegeR.cy
				};
				const p3 = {
					x: centerX - amp,
					y: internR.cy
				};
				const p4 = {
					x: targetX,
					y: targetY
				};
				waveD = [
					`M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`,
					smoothSegment(p0.x, p0.y, p1.x, p1.y),
					smoothSegment(p1.x, p1.y, p2.x, p2.y),
					smoothSegment(p2.x, p2.y, p3.x, p3.y),
					smoothSegment(p3.x, p3.y, p4.x, p4.y)
				].join(" ");
			} else {
				const gutterX = tlR.left + 14;
				const p0 = {
					x: gutterX,
					y: tlR.top - 28
				};
				const p1 = {
					x: gutterX + 9,
					y: schoolR.cy
				};
				const p2 = {
					x: gutterX - 9,
					y: collegeR.cy
				};
				const p3 = {
					x: gutterX + 9,
					y: internR.cy
				};
				const p4 = {
					x: targetX,
					y: targetY
				};
				waveD = [
					`M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`,
					smoothSegment(p0.x, p0.y, p1.x, p1.y),
					smoothSegment(p1.x, p1.y, p2.x, p2.y),
					smoothSegment(p2.x, p2.y, p3.x, p3.y),
					smoothSegment(p3.x, p3.y, p4.x, p4.y)
				].join(" ");
			}
			const key = `${Math.round(rootRect.width)}x${Math.round(rootRect.height)}:${Math.round(slotR.left)},${Math.round(slotR.top)}`;
			setGeom((prev) => prev?.key === key ? prev : {
				key,
				width: rootRect.width,
				height: rootRect.height,
				waveD,
				slotX: slotR.left,
				slotY: slotR.top,
				slotScale,
				isDesktop
			});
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
	(0, import_react.useEffect)(() => {
		if (!ready || !geom || !rootRef.current || !wavePathRef.current) return;
		const root = rootRef.current;
		const waveGroup = waveGroupRef.current;
		const wavePath = wavePathRef.current;
		const dot = dotRef.current;
		const letters = letterRefs.current.filter((el) => Boolean(el));
		const school = root.querySelector("[data-timeline-card='school']");
		const college = root.querySelector("[data-timeline-card='college']");
		const intern = root.querySelector("[data-timeline-card='internship']");
		const skillsFilters = root.querySelector("[data-skills-filters]");
		const skillsMarquee = root.querySelector("[data-skills-marquee]");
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
		(async () => {
			const { default: gsap } = await import("../_libs/gsap.mjs").then((n) => n.i);
			const { ScrollTrigger } = await import("../_libs/gsap.mjs").then((n) => n.n);
			if (cancelled) return;
			gsap.registerPlugin(ScrollTrigger);
			const ctx = gsap.context(() => {
				gsap.set(wavePath, {
					strokeDasharray: waveLen,
					strokeDashoffset: waveLen
				});
				if (waveGroup) gsap.set(waveGroup, { opacity: 1 });
				if (dot) gsap.set(dot, { opacity: 0 });
				letters.forEach((el, idx) => {
					gsap.set(el, {
						strokeDasharray: letterLens[idx],
						strokeDashoffset: letterLens[idx]
					});
				});
				const isDesktop = window.innerWidth >= 768;
				if (school) gsap.set(school, {
					opacity: 0,
					y: 24,
					x: isDesktop ? -24 : 0,
					scale: .95
				});
				if (college) gsap.set(college, {
					opacity: 0,
					y: 24,
					x: isDesktop ? 24 : 0,
					scale: .95
				});
				if (intern) gsap.set(intern, {
					opacity: 0,
					y: 24,
					x: isDesktop ? -24 : 0,
					scale: .95
				});
				if (skillsFilters) gsap.set(skillsFilters, {
					opacity: 0,
					y: 14
				});
				if (skillsMarquee) gsap.set(skillsMarquee, {
					opacity: 0,
					y: 22
				});
				const tlEl = root.querySelector("[data-about-timeline]");
				const slotEl = root.querySelector("[data-skills-heading-slot]");
				if (!tlEl || !slotEl) return;
				const timeline = gsap.timeline({ scrollTrigger: {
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
						if (p > .01 && p <= .6) {
							const wp = Math.min(1, p / .6);
							const pt = wavePath.getPointAtLength(wp * waveLen);
							dot.setAttribute("cx", `${pt.x}`);
							dot.setAttribute("cy", `${pt.y}`);
							dot.style.opacity = "1";
						} else if (p > .6 && p < .88) {
							const lp = (p - .6) / .28;
							const idx = Math.min(letters.length - 1, Math.floor(lp * letters.length));
							const localP = Math.min(1, lp * letters.length - idx);
							const activeLetter = letters[idx];
							if (activeLetter) {
								const pt = activeLetter.getPointAtLength(localP * letterLens[idx]);
								dot.setAttribute("cx", `${geom.slotX + pt.x * geom.slotScale}`);
								dot.setAttribute("cy", `${geom.slotY + pt.y * geom.slotScale}`);
								dot.style.opacity = "1";
							}
						} else dot.style.opacity = "0";
					}
				} });
				timeline.to(wavePath, {
					strokeDashoffset: 0,
					duration: .6,
					ease: "none"
				}, 0);
				if (school) timeline.to(school, {
					opacity: 1,
					y: 0,
					x: 0,
					scale: 1,
					duration: .08,
					ease: "power2.out"
				}, 0);
				if (college) timeline.to(college, {
					opacity: 1,
					y: 0,
					x: 0,
					scale: 1,
					duration: .1,
					ease: "power2.out"
				}, .14);
				if (intern) timeline.to(intern, {
					opacity: 1,
					y: 0,
					x: 0,
					scale: 1,
					duration: .1,
					ease: "power2.out"
				}, .3);
				const letterStep = .32 / letters.length;
				letters.forEach((el, idx) => {
					timeline.to(el, {
						strokeDashoffset: 0,
						duration: letterStep * 1.25,
						ease: "power1.inOut"
					}, .56 + idx * letterStep);
				});
				if (waveGroup) timeline.to(waveGroup, {
					opacity: 0,
					duration: .22,
					ease: "power2.out"
				}, .66);
				if (skillsFilters) timeline.to(skillsFilters, {
					opacity: 1,
					y: 0,
					duration: .14,
					ease: "power2.out"
				}, .8);
				if (skillsMarquee) timeline.to(skillsMarquee, {
					opacity: 1,
					y: 0,
					duration: .16,
					ease: "power2.out"
				}, .84);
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
	}, [
		geom,
		ready,
		reduced
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: rootRef,
		className: "relative overflow-x-clip",
		children: [children, geom ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			"data-about-skills-svg": true,
			"aria-hidden": "true",
			width: geom.width,
			height: geom.height,
			viewBox: `0 0 ${geom.width} ${geom.height}`,
			className: "pointer-events-none absolute inset-0 z-20 overflow-visible",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("filter", {
					id: "wave-glow",
					x: "-120%",
					y: "-120%",
					width: "340%",
					height: "340%",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("feGaussianBlur", {
						stdDeviation: "4",
						result: "blur"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("feMerge", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("feMergeNode", { in: "blur" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feMergeNode", { in: "SourceGraphic" })] })]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
					ref: waveGroupRef,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						"data-wave-path": true,
						ref: wavePathRef,
						d: geom.waveD,
						fill: "none",
						stroke: "#ffffff",
						strokeOpacity: .9,
						strokeWidth: geom.isDesktop ? 2.5 : 2,
						strokeLinecap: "round",
						filter: "url(#wave-glow)"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					ref: dotRef,
					r: 5,
					fill: "#ffffff",
					filter: "url(#wave-glow)",
					style: { opacity: 0 }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
					ref: skillsGroupRef,
					transform: `translate(${geom.slotX}, ${geom.slotY}) scale(${geom.slotScale})`,
					children: SKILLS_LETTERS.map((letter, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						ref: (el) => {
							letterRefs.current[idx] = el;
						},
						d: letter.d,
						fill: "none",
						stroke: "#ffffff",
						strokeOpacity: .95,
						strokeWidth: Math.max(1.8, 2.4 / Math.max(.5, geom.slotScale)),
						strokeLinecap: "round",
						strokeLinejoin: "round"
					}, letter.id))
				})
			]
		}) : null]
	});
}
var certificates = [
	{
		id: "cert-01",
		name: "Generative AI and LLMs: Architecture and DataPreparation",
		image: "/images/certificates/co.jpg",
		alt: "Certificate 01 placeholder preview"
	},
	{
		id: "cert-02",
		name: "SAP",
		image: "/images/certificates/sap.jpg",
		alt: "Certificate 02 placeholder preview"
	},
	{
		id: "cert-03",
		name: "Java",
		image: "/images/certificates/java.jpg",
		alt: "Certificate 03 placeholder preview"
	},
	{
		id: "cert-04",
		name: "Python",
		image: "/images/certificates/python.jpg",
		alt: "Certificate 04 placeholder preview"
	}
];
var ease = [
	.16,
	1,
	.3,
	1
];
function Certificates() {
	const { ref, inView } = useInView({
		once: true,
		threshold: .14
	});
	const reduced = useReducedMotion();
	const [canHover, setCanHover] = (0, import_react.useState)(false);
	const [hovered, setHovered] = (0, import_react.useState)(null);
	const [expandedId, setExpandedId] = (0, import_react.useState)(null);
	const cursorX = useMotionValue(-999);
	const cursorY = useMotionValue(-999);
	const smoothX = useSpring(cursorX, {
		stiffness: 280,
		damping: 28,
		mass: .45
	});
	const smoothY = useSpring(cursorY, {
		stiffness: 280,
		damping: 28,
		mass: .45
	});
	(0, import_react.useEffect)(() => {
		const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
		const update = () => setCanHover(mq.matches);
		update();
		mq.addEventListener("change", update);
		return () => mq.removeEventListener("change", update);
	}, []);
	const handleMouseMove = (event) => {
		if (!canHover) return;
		const previewWidth = 460;
		const previewHeight = 360;
		const offset = 24;
		const maxX = window.innerWidth - previewWidth - 16;
		const maxY = window.innerHeight - previewHeight - 16;
		cursorX.set(Math.min(maxX, Math.max(16, event.clientX + offset)));
		cursorY.set(Math.min(maxY, Math.max(16, event.clientY - previewHeight / 2)));
	};
	const visible = inView || reduced;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "certificates",
		ref,
		className: "relative border-t border-line px-5 py-24 md:px-10 md:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid w-full max-w-[90rem] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: reduced ? false : {
					opacity: 0,
					y: 24
				},
				animate: visible ? {
					opacity: 1,
					y: 0
				} : {
					opacity: 0,
					y: 24
				},
				transition: {
					duration: reduced ? 0 : .8,
					ease
				},
				className: "lg:sticky lg:top-28 lg:self-start",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-section font-medium leading-[0.9] tracking-[-0.045em] text-fg",
					children: "CERTIFICATES"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t border-line",
				onMouseMove: handleMouseMove,
				onMouseLeave: () => setHovered(null),
				children: certificates.map((cert, index) => {
					const isExpanded = expandedId === cert.id;
					const active = hovered?.id === cert.id || isExpanded;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: reduced ? false : {
							opacity: 0,
							y: 18
						},
						animate: visible ? {
							opacity: 1,
							y: 0
						} : {
							opacity: 0,
							y: 18
						},
						transition: {
							duration: reduced ? 0 : .65,
							delay: reduced ? 0 : .08 + index * .07,
							ease
						},
						className: "border-b border-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-expanded": !canHover ? isExpanded : void 0,
							onMouseEnter: () => {
								if (canHover) setHovered(cert);
							},
							onFocus: () => {
								if (canHover) setHovered(cert);
							},
							onBlur: () => {
								if (canHover) setHovered(null);
							},
							onClick: () => {
								if (!canHover) setExpandedId((prev) => prev === cert.id ? null : cert.id);
							},
							className: `group relative overflow-hidden flex w-full items-center justify-between gap-4 rounded-xl px-3 py-6 text-left outline-none transition-all duration-300 sm:px-4 sm:py-7 ${active ? "bg-white" : "hover:bg-white/[0.03]"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 bg-white origin-left transition-transform duration-500 ease-out pointer-events-none ${active ? "scale-x-100" : "scale-x-0"}` }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "relative z-10 flex items-center gap-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: `h-2 w-2 shrink-0 rounded-full bg-fg transition-all duration-300 ${active ? "scale-100 opacity-100" : "scale-0 opacity-0"}`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `relative z-10 font-display text-xl tracking-tight transition-colors duration-300 sm:text-2xl md:text-[1.7rem] ${active ? "font-medium text-black" : hovered ? "text-fg/40" : "text-fg/80 group-hover:text-black"}`,
										children: cert.name
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex shrink-0 items-center text-muted transition-colors duration-300 group-hover:text-fg lg:hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
										size: 18,
										"aria-hidden": "true",
										className: `transition-transform duration-300 ${isExpanded ? "rotate-180" : ""} ${active ? "text-black" : "text-fg group-hover:text-black"}`
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
							initial: false,
							children: !canHover && isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: {
									height: 0,
									opacity: 0
								},
								animate: {
									height: "auto",
									opacity: 1
								},
								exit: {
									height: 0,
									opacity: 0
								},
								transition: {
									duration: reduced ? 0 : .38,
									ease
								},
								className: "overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pb-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-hidden rounded-2xl border border-line bg-card p-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: cert.image,
											alt: cert.alt,
											loading: "lazy",
											className: "h-auto max-h-[420px] w-full rounded-xl object-contain"
										})
									})
								})
							}) : null
						})]
					}, cert.id);
				})
			})]
		}), canHover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: hovered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			"aria-hidden": "true",
			style: {
				left: smoothX,
				top: smoothY
			},
			initial: reduced ? { opacity: 1 } : {
				opacity: 0,
				scale: .92
			},
			animate: {
				opacity: 1,
				scale: 1
			},
			exit: reduced ? { opacity: 0 } : {
				opacity: 0,
				scale: .92
			},
			transition: {
				duration: reduced ? 0 : .24,
				ease
			},
			className: "pointer-events-none fixed z-40 w-[460px] overflow-hidden rounded-2xl border border-white/15 bg-card/95 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
				src: hovered.image,
				alt: hovered.alt,
				initial: reduced ? false : {
					opacity: .4,
					scale: .98
				},
				animate: {
					opacity: 1,
					scale: 1
				},
				transition: {
					duration: reduced ? 0 : .22,
					ease
				},
				className: "h-auto max-h-[340px] w-full rounded-xl object-contain"
			}, hovered.id)
		}, "cert-hover-preview") : null }) : null]
	});
}
var instagramPhotos = [
	{
		src: "/images/scrap-desk.jpg",
		alt: "Workspace scrapbook photograph",
		top: "6%",
		left: "2%",
		mobileTop: "1%",
		mobileLeft: "-5%",
		mobileWidth: 118,
		width: 225,
		rotate: -11,
		pin: "white",
		delay: 0
	},
	{
		src: "/images/scrap-paper.jpg",
		alt: "Open book and notes photograph",
		top: "3%",
		left: "23%",
		mobileTop: "28%",
		mobileLeft: "-7%",
		mobileWidth: 108,
		width: 185,
		rotate: 7,
		pin: "white",
		delay: .15
	},
	{
		src: "/images/scrap-travel.jpg",
		alt: "Sample travel photograph",
		top: "45%",
		left: "1%",
		mobileBottom: "14%",
		mobileLeft: "-6%",
		mobileWidth: 114,
		width: 200,
		rotate: 8,
		pin: "white",
		delay: .3
	},
	{
		src: "/images/scrap-campus.jpg",
		alt: "Campus moment photograph",
		bottom: "2%",
		left: "43%",
		mobileBottom: "-2%",
		mobileLeft: "26%",
		mobileWidth: 104,
		width: 180,
		rotate: -4,
		pin: "white",
		delay: .45
	},
	{
		src: "/images/scrap-friends.jpg",
		alt: "Friends cafe moment photograph",
		top: "5%",
		right: "3%",
		mobileTop: "2%",
		mobileRight: "-5%",
		mobileWidth: 122,
		width: 215,
		rotate: -7,
		pin: "white",
		delay: .25
	},
	{
		src: "/images/project-06.jpg",
		alt: "Vibrant outdoor photograph",
		top: "26%",
		right: "2%",
		mobileTop: "32%",
		mobileRight: "-7%",
		mobileWidth: 108,
		width: 205,
		rotate: 9,
		pin: "white",
		delay: .4
	},
	{
		src: "/images/scrap-objects.jpg",
		alt: "Camera still life photograph",
		bottom: "4%",
		right: "3%",
		mobileBottom: "16%",
		mobileRight: "-5%",
		mobileWidth: 112,
		width: 195,
		rotate: -8,
		pin: "white",
		delay: .55
	}
];
var linkedinPhotos = [
	{
		src: "/images/project-02.jpg",
		alt: "Workspace laptop photograph",
		top: "5%",
		left: "2%",
		mobileTop: "1%",
		mobileLeft: "-6%",
		mobileWidth: 112,
		width: 210,
		rotate: -9,
		pin: "blue",
		delay: .15
	},
	{
		src: "/images/scrap-campus.jpg",
		alt: "Campus portrait circle",
		top: "6%",
		left: "22%",
		mobileTop: "38%",
		mobileLeft: "-8%",
		mobileWidth: 96,
		width: 160,
		rotate: -4,
		circle: true,
		delay: .3
	},
	{
		src: "/images/scrap-desk.jpg",
		alt: "Studio desk photograph",
		top: "4%",
		right: "3%",
		mobileTop: "1%",
		mobileRight: "-6%",
		mobileWidth: 112,
		width: 210,
		rotate: 8,
		pin: "blue",
		delay: .25
	},
	{
		src: "/images/project-03.jpg",
		alt: "Design showcase photograph",
		bottom: "5%",
		right: "2%",
		mobileBottom: "2%",
		mobileRight: "-6%",
		mobileWidth: 108,
		width: 200,
		rotate: -7,
		pin: "white",
		delay: .45
	}
];
var githubPhotos = [
	{
		src: "/images/project-04.jpg",
		alt: "Night coding scene",
		top: "5%",
		left: "2%",
		mobileTop: "1%",
		mobileLeft: "-6%",
		mobileWidth: 112,
		width: 210,
		rotate: -8,
		pin: "white",
		delay: .15
	},
	{
		src: "/images/scrap-night.jpg",
		alt: "Late night city circle",
		top: "6%",
		right: "22%",
		mobileTop: "38%",
		mobileRight: "-8%",
		mobileWidth: 96,
		width: 160,
		rotate: 5,
		circle: true,
		delay: .3
	},
	{
		src: "/images/project-05.jpg",
		alt: "Developer hardware photograph",
		top: "5%",
		right: "3%",
		mobileTop: "1%",
		mobileRight: "-6%",
		mobileWidth: 112,
		width: 205,
		rotate: 9,
		pin: "white",
		delay: .25
	},
	{
		src: "/images/project-01.jpg",
		alt: "Architectural structure photograph",
		bottom: "4%",
		right: "3%",
		mobileBottom: "2%",
		mobileLeft: "-6%",
		mobileWidth: 108,
		width: 200,
		rotate: -6,
		pin: "white",
		delay: .45
	}
];
function DraggableCard({ photo, bounds, active = true, index = 0 }) {
	const [canDrag, setCanDrag] = (0, import_react.useState)(false);
	const [isMobile, setIsMobile] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setCanDrag(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
		const mq = window.matchMedia("(max-width: 767px)");
		const update = () => setIsMobile(mq.matches);
		update();
		mq.addEventListener("change", update);
		return () => mq.removeEventListener("change", update);
	}, []);
	if (isMobile && photo.hideOnMobile) return null;
	const top = isMobile && photo.mobileTop !== void 0 ? photo.mobileTop : photo.top;
	const bottom = isMobile && photo.mobileBottom !== void 0 ? photo.mobileBottom : photo.bottom;
	const left = isMobile && photo.mobileLeft !== void 0 ? photo.mobileLeft : photo.left;
	const right = isMobile && photo.mobileRight !== void 0 ? photo.mobileRight : photo.right;
	const width = isMobile ? `${photo.mobileWidth ?? 116}px` : `min(${photo.width}px, 28vw)`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		drag: canDrag,
		dragConstraints: bounds,
		dragElastic: .16,
		dragMomentum: false,
		initial: {
			opacity: 0,
			scale: .88,
			y: 20
		},
		animate: active ? {
			opacity: 1,
			scale: 1,
			y: 0
		} : {
			opacity: 0,
			scale: .88,
			y: 20
		},
		transition: {
			duration: .65,
			delay: .15 + index * .08,
			ease: [
				.16,
				1,
				.3,
				1
			]
		},
		className: `group absolute ${canDrag ? "cursor-grab active:cursor-grabbing" : ""}`,
		style: {
			top,
			bottom,
			left,
			right,
			width,
			rotate: photo.rotate,
			zIndex: 4
		},
		whileHover: canDrag ? {
			scale: 1.05,
			zIndex: 25
		} : void 0,
		whileTap: { scale: .98 },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative",
			children: [photo.pin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				className: `absolute -top-3 left-1/2 z-10 -translate-x-1/2 ${photo.pin === "white" ? "text-white" : photo.pin === "blue" ? "text-pin" : "text-pin-warm"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					width: "20",
					height: "20",
					viewBox: "0 0 24 24",
					fill: "currentColor",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "12",
						cy: "7",
						r: "3.2"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 10.2 13 21 12 18.6 11 21Z" })]
				})
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: photo.src,
				alt: photo.alt,
				width: photo.width,
				height: photo.circle ? photo.width : Math.round(photo.width * 1.25),
				loading: "lazy",
				draggable: false,
				className: `w-full object-cover shadow-[0_22px_50px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] ${photo.circle ? "aspect-square rounded-full border-2 border-white/30" : "rounded-2xl border border-line md:rounded-3xl"}`,
				style: photo.circle ? void 0 : { aspectRatio: "4 / 5" }
			})]
		})
	});
}
function HandwrittenHeading({ text, active, accentColor = "#ffffff", gradientClassName = "", showUnderline = true, className = "" }) {
	const reduced = useReducedMotion();
	const hasGradient = Boolean(gradientClassName);
	if (reduced) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
		className: `px-6 py-2 font-script leading-[1.15] tracking-normal ${hasGradient ? gradientClassName : "text-fg"} ${className}`,
		style: { fontSize: "clamp(4.2rem, 14vw, 9.2rem)" },
		children: text
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative inline-flex flex-col items-center overflow-visible px-6 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative inline-flex items-center overflow-visible",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.h3, {
				"aria-label": text,
				initial: {
					opacity: 0,
					clipPath: "inset(-24px 100% -24px -24px)"
				},
				animate: active ? {
					opacity: 1,
					clipPath: "inset(-24px -24px -24px -24px)"
				} : {
					opacity: 0,
					clipPath: "inset(-24px 100% -24px -24px)"
				},
				transition: {
					clipPath: {
						duration: 1.05,
						delay: .14,
						ease: [
							.22,
							1,
							.36,
							1
						]
					},
					opacity: {
						duration: .25,
						delay: .12
					}
				},
				className: `px-3 font-script leading-[1.15] tracking-normal ${hasGradient ? gradientClassName : "text-fg"} ${className}`,
				style: { fontSize: "clamp(4.2rem, 14vw, 9.2rem)" },
				children: text
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				"aria-hidden": "true",
				initial: {
					opacity: 0,
					scaleY: .4
				},
				animate: active ? {
					opacity: [
						0,
						1,
						1,
						0
					],
					scaleY: [
						.6,
						1,
						1,
						.5
					]
				} : { opacity: 0 },
				transition: {
					duration: 1.15,
					times: [
						0,
						.08,
						.88,
						1
					],
					delay: .12
				},
				className: "ml-1 inline-block h-[0.68em] w-[2.5px] self-center rounded-full",
				style: {
					backgroundColor: accentColor,
					fontSize: "clamp(4.2rem, 14vw, 9.2rem)"
				}
			})]
		}), showUnderline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
			"aria-hidden": "true",
			viewBox: "0 0 240 16",
			fill: "none",
			className: "mx-auto mt-0.5 h-4 w-full max-w-[260px] overflow-visible",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.path, {
				d: "M 4 10 Q 72 2, 138 9 T 236 6",
				stroke: accentColor,
				strokeOpacity: .65,
				strokeWidth: 2,
				strokeLinecap: "round",
				initial: {
					pathLength: 0,
					opacity: 0
				},
				animate: active ? {
					pathLength: 1,
					opacity: 1
				} : {
					pathLength: 0,
					opacity: 0
				},
				transition: {
					pathLength: {
						duration: .65,
						delay: .75,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					opacity: {
						duration: .2,
						delay: .75
					}
				}
			})
		}) : null]
	});
}
var LANG_COLORS = {
	TypeScript: "#3178C6",
	JavaScript: "#F7DF1E",
	Python: "#3776AB",
	"C++": "#00599C",
	HTML: "#E34F26",
	CSS: "#1572B6"
};
var SAMPLE_REPOS = [{
	id: 1,
	name: "portfolio-experience",
	description: "Sample repository placeholder — replace with live GitHub repositories.",
	language: "TypeScript",
	stargazers_count: 0,
	html_url: siteConfig.github.url,
	isPlaceholder: true
}, {
	id: 2,
	name: "creative-motion-lab",
	description: "Sample repository placeholder — WebGL & GSAP experiments.",
	language: "JavaScript",
	stargazers_count: 0,
	html_url: siteConfig.github.url,
	isPlaceholder: true
}];
var cardBase$1 = "rounded-2xl border border-white/10 bg-[#0b0d11]/95 p-3.5 text-center shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-white/30 sm:p-4 lg:bg-[#0b0d11]/90 lg:backdrop-blur-xl";
function GitHubSection({ activeOverride }) {
	const { ref, inView } = useInView({
		once: true,
		threshold: .16
	});
	const stageRef = (0, import_react.useRef)(null);
	const active = activeOverride ?? inView;
	const [repos, setRepos] = (0, import_react.useState)(SAMPLE_REPOS);
	const [canDrag, setCanDrag] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setCanDrag(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
	}, []);
	(0, import_react.useEffect)(() => {
		const username = siteConfig.github.username;
		const controller = new AbortController();
		fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=3`, {
			signal: controller.signal,
			headers: { Accept: "application/vnd.github+json" }
		}).then(async (response) => {
			if (!response.ok) return;
			const data = await response.json();
			if (Array.isArray(data) && data.length > 0) setRepos(data.slice(0, 2));
		}).catch(() => {});
		return () => controller.abort();
	}, []);
	const heatmapCells = Array.from({ length: 98 }, (_, index) => {
		const band = (index * 13 + 3) % 5;
		return band === 0 ? .9 : band === 1 ? .55 : band === 2 ? .28 : .1;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "github-scene",
		ref: (node) => {
			ref.current = node;
			stageRef.current = node;
		},
		className: "relative flex h-[100dvh] w-full items-center justify-center overflow-hidden border-t border-line/60 bg-bg px-4 py-6 sm:px-6 sm:py-10 md:px-10 lg:py-8",
		children: [githubPhotos.map((photo, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DraggableCard, {
			photo,
			bounds: stageRef,
			active,
			index
		}, `${photo.src}-${photo.top ?? photo.bottom}`)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative z-10 mx-auto h-full w-full max-w-6xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-full flex-col items-center justify-between py-2 lg:relative lg:justify-center lg:py-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid w-full grid-cols-2 items-start gap-2.5 sm:gap-4 lg:contents",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
							drag: canDrag,
							dragConstraints: stageRef,
							dragElastic: .14,
							dragMomentum: false,
							whileHover: canDrag ? {
								scale: 1.04,
								zIndex: 30
							} : void 0,
							initial: {
								opacity: 0,
								x: -24,
								y: 16
							},
							animate: active ? {
								opacity: 1,
								x: 0,
								y: 0
							} : {
								opacity: 0,
								x: -24,
								y: 16
							},
							transition: {
								duration: .6,
								delay: .25,
								ease: [
									.16,
									1,
									.3,
									1
								]
							},
							style: { rotate: canDrag ? -4 : -2 },
							className: `${cardBase$1} flex flex-col items-center ${canDrag ? "cursor-grab active:cursor-grabbing" : ""} lg:pointer-events-auto lg:absolute lg:left-2 lg:top-[14%] lg:w-[255px]`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: siteConfig.profileImage,
									alt: siteConfig.github.username,
									width: 44,
									height: 44,
									draggable: false,
									className: "h-10 w-10 rounded-full border border-white/25 object-cover sm:h-11 sm:w-11"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 min-w-0 max-w-full sm:mt-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "truncate font-display text-sm font-medium text-fg",
										children: siteConfig.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate font-mono text-[11px] text-muted",
										children: ["@", siteConfig.github.username]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted sm:mt-2 sm:line-clamp-none",
									children: "Editable developer profile summary."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: siteConfig.github.url,
									target: "_blank",
									rel: "noreferrer",
									onPointerDown: (e) => e.stopPropagation(),
									className: "mt-2.5 inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-fg transition-colors hover:bg-fg hover:text-bg sm:mt-3 sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[10px]",
									children: ["View Profile", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
										size: 10,
										"aria-hidden": "true"
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col gap-2.5 sm:gap-3 lg:pointer-events-auto lg:absolute lg:right-2 lg:top-[8%] lg:w-[275px]",
							children: repos.map((repo, idx) => {
								const langColor = repo.language && LANG_COLORS[repo.language] || "#a1a1aa";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
									drag: canDrag,
									dragConstraints: stageRef,
									dragElastic: .14,
									dragMomentum: false,
									whileHover: canDrag ? {
										scale: 1.04,
										zIndex: 30
									} : void 0,
									initial: {
										opacity: 0,
										x: 24,
										y: 14
									},
									animate: active ? {
										opacity: 1,
										x: 0,
										y: 0
									} : {
										opacity: 0,
										x: 24,
										y: 14
									},
									transition: {
										duration: .6,
										delay: .35 + idx * .12,
										ease: [
											.16,
											1,
											.3,
											1
										]
									},
									style: { rotate: canDrag ? idx === 0 ? 3 : -2 : idx === 0 ? 2 : -1 },
									className: `${cardBase$1} flex flex-col items-center ${canDrag ? "cursor-grab active:cursor-grabbing" : ""}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex max-w-full items-center justify-center gap-1.5 sm:gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate font-mono text-xs font-medium text-fg",
												children: repo.name
											}), !repo.isPlaceholder ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-muted",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
													size: 10,
													"aria-hidden": "true"
												}), repo.stargazers_count]
											}) : null]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted sm:mt-1.5",
											children: repo.description || "Repository on GitHub."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 flex flex-wrap items-center justify-center gap-2 font-mono text-[9px] text-muted sm:mt-2.5 sm:gap-4 sm:text-[10px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "h-2 w-2 rounded-full",
													style: { backgroundColor: langColor },
													"aria-hidden": "true"
												}), repo.language || "Code"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: repo.html_url,
												target: "_blank",
												rel: "noreferrer",
												onPointerDown: (e) => e.stopPropagation(),
												className: "inline-flex items-center gap-1 text-fg/80 hover:text-fg",
												children: ["View", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
													size: 9,
													"aria-hidden": "true"
												})]
											})]
										})
									]
								}, repo.id);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-20 my-2 flex flex-col items-center text-center lg:my-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
								src: github_default,
								alt: "GitHub",
								width: 56,
								height: 56,
								initial: {
									opacity: 0,
									scale: .75
								},
								animate: active ? {
									opacity: 1,
									scale: 1
								} : {
									opacity: 0,
									scale: .75
								},
								transition: {
									duration: .55,
									ease: [
										.16,
										1,
										.3,
										1
									]
								},
								className: "mb-2 h-12 w-12 sm:mb-3 sm:h-14 sm:w-14"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandwrittenHeading, {
								text: "GitHub",
								active,
								accentColor: "#ffffff",
								showUnderline: false,
								gradientClassName: "bg-gradient-to-r from-[#ffffff] via-[#d4d4d8] to-[#71717a] bg-clip-text text-transparent"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: {
									opacity: 0,
									y: 12
								},
								animate: active ? {
									opacity: 1,
									y: 0
								} : {
									opacity: 0,
									y: 12
								},
								transition: {
									duration: .5,
									delay: .55,
									ease: [
										.16,
										1,
										.3,
										1
									]
								},
								className: "mt-3 sm:mt-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MagneticButton, {
									href: siteConfig.github.url,
									external: true,
									children: "View GitHub"
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid w-full grid-cols-2 items-start gap-2.5 sm:gap-4 lg:contents",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
							drag: canDrag,
							dragConstraints: stageRef,
							dragElastic: .14,
							dragMomentum: false,
							whileHover: canDrag ? {
								scale: 1.04,
								zIndex: 30
							} : void 0,
							initial: {
								opacity: 0,
								x: -20,
								y: 24
							},
							animate: active ? {
								opacity: 1,
								x: 0,
								y: 0
							} : {
								opacity: 0,
								x: -20,
								y: 24
							},
							transition: {
								duration: .65,
								delay: .55,
								ease: [
									.16,
									1,
									.3,
									1
								]
							},
							style: { rotate: canDrag ? 3 : 2 },
							className: `${cardBase$1} flex flex-col items-center overflow-hidden ${canDrag ? "cursor-grab active:cursor-grabbing" : ""} lg:pointer-events-auto lg:absolute lg:bottom-[10%] lg:left-6 lg:w-[255px]`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[9px] uppercase tracking-[0.12em] text-muted sm:text-[10px]",
								children: "Activity Grid"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 grid grid-flow-col grid-rows-7 gap-0.5 sm:mt-2.5 sm:gap-1",
								"aria-hidden": "true",
								children: heatmapCells.map((opacity, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "h-2 w-2 rounded-[2px] bg-[#39d353] transition-transform duration-150 hover:scale-125 sm:h-2.5 sm:w-2.5",
									style: { opacity }
								}, idx))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
							drag: canDrag,
							dragConstraints: stageRef,
							dragElastic: .14,
							dragMomentum: false,
							whileHover: canDrag ? {
								scale: 1.04,
								zIndex: 30
							} : void 0,
							initial: {
								opacity: 0,
								x: 20,
								y: 24
							},
							animate: active ? {
								opacity: 1,
								x: 0,
								y: 0
							} : {
								opacity: 0,
								x: 20,
								y: 24
							},
							transition: {
								duration: .65,
								delay: .68,
								ease: [
									.16,
									1,
									.3,
									1
								]
							},
							style: { rotate: canDrag ? -4 : -2 },
							className: `${cardBase$1} flex flex-col items-center ${canDrag ? "cursor-grab active:cursor-grabbing" : ""} lg:pointer-events-auto lg:absolute lg:bottom-[8%] lg:right-6 lg:w-[265px]`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted sm:text-[10px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitCommitHorizontal, {
									size: 12,
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Recent Activity" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 w-full space-y-1.5 font-mono text-[10px] sm:mt-2.5 sm:space-y-2 sm:text-[11px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-line/70 bg-bg/60 px-2 py-1.5 sm:px-2.5 sm:py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-fg",
										children: "feat: update skills particle grid"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-[9px] text-muted sm:text-[10px]",
										children: "portfolio · recently"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-line/70 bg-bg/60 px-2 py-1.5 sm:px-2.5 sm:py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-fg",
										children: "style: refine scroll wave SVG"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-[9px] text-muted sm:text-[10px]",
										children: "motion-lab · sample"
									})]
								})]
							})]
						})]
					})
				]
			})
		})]
	});
}
function format(time) {
	if (!Number.isFinite(time)) return "0:00";
	const minutes = Math.floor(time / 60);
	const seconds = Math.floor(time % 60);
	return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
function MusicPlayer({ track, activeId, onActivate, tilt = -3, bounds }) {
	const audioRef = (0, import_react.useRef)(null);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [time, setTime] = (0, import_react.useState)(0);
	const [duration, setDuration] = (0, import_react.useState)(0);
	const [canDrag, setCanDrag] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setCanDrag(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
	}, []);
	(0, import_react.useEffect)(() => {
		const audio = audioRef.current;
		if (!audio) return;
		if (activeId !== track.id && !audio.paused) {
			audio.pause();
			setPlaying(false);
		}
	}, [activeId, track.id]);
	const toggle = async () => {
		const audio = audioRef.current;
		if (!audio) return;
		if (audio.paused) {
			onActivate(track.id);
			try {
				await audio.play();
				setPlaying(true);
			} catch {
				setPlaying(false);
			}
		} else {
			audio.pause();
			setPlaying(false);
			onActivate(null);
		}
	};
	const seek = (value) => {
		const audio = audioRef.current;
		if (!audio || !duration) return;
		audio.currentTime = value * duration;
		setTime(audio.currentTime);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		drag: Boolean(bounds) && canDrag,
		dragConstraints: bounds,
		dragElastic: .14,
		dragMomentum: false,
		whileHover: canDrag ? {
			scale: 1.04,
			zIndex: 30
		} : void 0,
		whileTap: { scale: .98 },
		className: `w-[min(100%,232px)] rounded-2xl border border-white/15 bg-[#121216]/95 p-3 shadow-[0_12px_30px_rgba(0,0,0,0.4)] lg:bg-white/[0.08] lg:backdrop-blur-xl ${bounds && canDrag ? "cursor-grab active:cursor-grabbing" : ""}`,
		style: { rotate: tilt },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
				ref: audioRef,
				src: track.src,
				preload: "metadata",
				onTimeUpdate: (event) => setTime(event.currentTarget.currentTime),
				onLoadedMetadata: (event) => setDuration(event.currentTarget.duration),
				onEnded: () => {
					setPlaying(false);
					onActivate(null);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: track.cover,
						alt: "",
						width: 44,
						height: 44,
						draggable: false,
						className: "h-11 w-11 shrink-0 rounded-xl object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate font-display text-xs font-medium text-fg",
							children: track.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate font-mono text-[10px] uppercase tracking-[0.14em] text-muted",
							children: track.artist
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onPointerDown: (e) => e.stopPropagation(),
						onClick: () => void toggle(),
						"aria-label": playing ? `Pause ${track.title}` : `Play ${track.title}`,
						className: "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-fg text-bg transition-transform duration-200 hover:scale-105",
						children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
							size: 13,
							className: "translate-x-px"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2.5 flex items-center gap-2",
				onPointerDown: (e) => e.stopPropagation(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "sr-only",
						children: ["Seek ", track.title]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"data-keep-cursor": true,
						type: "range",
						min: 0,
						max: 1,
						step: .001,
						value: duration ? time / duration : 0,
						"aria-valuetext": `${format(time)} of ${format(duration)}`,
						onChange: (event) => seek(Number(event.target.value)),
						className: "h-1 w-full cursor-pointer accent-white"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-[10px] tabular-nums text-muted",
					children: format(time)
				})]
			})
		]
	});
}
function InstagramSection({ activeOverride }) {
	const { ref, inView } = useInView({
		once: true,
		threshold: .18
	});
	const stageRef = (0, import_react.useRef)(null);
	const active = activeOverride ?? inView;
	const [activeTrack, setActiveTrack] = (0, import_react.useState)(null);
	const [first, second] = siteConfig.tracks;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "instagram-scene",
		ref: (node) => {
			ref.current = node;
			stageRef.current = node;
		},
		className: "relative flex h-[100dvh] w-full flex-col items-center justify-between overflow-hidden border-t border-line/60 bg-bg px-5 py-8 sm:py-12 md:px-12 lg:justify-center lg:py-8",
		children: [
			instagramPhotos.map((photo, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DraggableCard, {
				photo,
				bounds: stageRef,
				active,
				index
			}, `${photo.src}-${photo.top ?? photo.bottom}`)),
			first ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 18
				},
				animate: active ? {
					opacity: 1,
					y: 0
				} : {
					opacity: 0,
					y: 18
				},
				transition: {
					duration: .6,
					delay: .65,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "relative z-20 self-start lg:pointer-events-auto lg:absolute lg:bottom-8 lg:left-[4%]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MusicPlayer, {
					track: first,
					activeId: activeTrack,
					onActivate: setActiveTrack,
					tilt: -5,
					bounds: stageRef
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-20 mx-auto my-4 flex max-w-2xl flex-col items-center text-center lg:my-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
						src: instagram_default,
						alt: "Instagram",
						width: 56,
						height: 56,
						initial: {
							opacity: 0,
							scale: .75
						},
						animate: active ? {
							opacity: 1,
							scale: 1
						} : {
							opacity: 0,
							scale: .75
						},
						transition: {
							duration: .55,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						className: "mb-2 h-12 w-12 sm:mb-3 sm:h-14 sm:w-14"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandwrittenHeading, {
						text: "Instagram",
						active,
						accentColor: "#fd5949",
						showUnderline: false,
						gradientClassName: "bg-gradient-to-r from-[#feda75] via-[#fa7e1e] to-[#d62976] bg-clip-text text-transparent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: {
							opacity: 0,
							y: 12
						},
						animate: active ? {
							opacity: 1,
							y: 0
						} : {
							opacity: 0,
							y: 12
						},
						transition: {
							duration: .5,
							delay: .55,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						className: "mt-4 sm:mt-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MagneticButton, {
							href: siteConfig.instagram.url,
							external: true,
							children: "Follow Me"
						})
					})
				]
			}),
			second ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					y: 18
				},
				animate: active ? {
					opacity: 1,
					y: 0
				} : {
					opacity: 0,
					y: 18
				},
				transition: {
					duration: .6,
					delay: .75,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "relative z-20 self-end lg:pointer-events-auto lg:absolute lg:bottom-10 lg:right-[4%]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MusicPlayer, {
					track: second,
					activeId: activeTrack,
					onActivate: setActiveTrack,
					tilt: 4,
					bounds: stageRef
				})
			}) : null
		]
	});
}
var cardBase = "rounded-2xl border border-white/10 bg-[#0d1118]/95 p-3.5 text-center shadow-[0_14px_32px_rgba(0,0,0,0.4)] transition-colors duration-300 hover:border-[#0A66C2]/60 sm:p-4 lg:bg-[#0d1118]/88 lg:backdrop-blur-xl";
function LinkedInSection({ activeOverride }) {
	const { ref, inView } = useInView({
		once: true,
		threshold: .18
	});
	const stageRef = (0, import_react.useRef)(null);
	const active = activeOverride ?? inView;
	const [canDrag, setCanDrag] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setCanDrag(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "linkedin-scene",
		ref: (node) => {
			ref.current = node;
			stageRef.current = node;
		},
		className: "relative flex h-[100dvh] w-full items-center justify-center overflow-hidden border-t border-line/60 bg-bg px-4 py-6 sm:px-6 sm:py-10 md:px-10 lg:py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A66C2]/10 blur-[120px]"
			}),
			linkedinPhotos.map((photo, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DraggableCard, {
				photo,
				bounds: stageRef,
				active,
				index
			}, `${photo.src}-${photo.top ?? photo.bottom}`)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 mx-auto h-full w-full max-w-6xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex h-full flex-col items-center justify-between py-2 lg:relative lg:justify-center lg:py-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid w-full grid-cols-2 items-start gap-2.5 sm:gap-4 lg:contents",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
								drag: canDrag,
								dragConstraints: stageRef,
								dragElastic: .14,
								dragMomentum: false,
								whileHover: canDrag ? {
									scale: 1.04,
									zIndex: 30
								} : void 0,
								initial: {
									opacity: 0,
									x: -24,
									y: 16
								},
								animate: active ? {
									opacity: 1,
									x: 0,
									y: 0
								} : {
									opacity: 0,
									x: -24,
									y: 16
								},
								transition: {
									duration: .65,
									delay: .25,
									ease: [
										.16,
										1,
										.3,
										1
									]
								},
								style: { rotate: canDrag ? -4 : -2 },
								className: `${cardBase} flex flex-col items-center ${canDrag ? "cursor-grab active:cursor-grabbing" : ""} lg:pointer-events-auto lg:absolute lg:left-2 lg:top-[14%] lg:w-[255px]`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: siteConfig.profileImage,
										alt: siteConfig.linkedin.name,
										width: 48,
										height: 48,
										draggable: false,
										className: "h-10 w-10 rounded-full border-2 border-[#0A66C2]/60 object-cover sm:h-12 sm:w-12"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 min-w-0 max-w-full sm:mt-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "truncate font-display text-sm font-medium text-fg",
											children: siteConfig.linkedin.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate font-mono text-[10px] uppercase tracking-[0.1em] text-[#60a5fa]",
											children: "Headline Placeholder"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted sm:mt-2 sm:line-clamp-none",
										children: "Editable professional headline & summary."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: siteConfig.linkedin.url,
										target: "_blank",
										rel: "noreferrer",
										onPointerDown: (e) => e.stopPropagation(),
										className: "mt-2.5 inline-flex items-center rounded-full border border-[#0A66C2]/50 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-fg transition-colors hover:bg-[#0A66C2] sm:mt-3 sm:px-3 sm:py-1 sm:text-[10px]",
										children: "Connect"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
								drag: canDrag,
								dragConstraints: stageRef,
								dragElastic: .14,
								dragMomentum: false,
								whileHover: canDrag ? {
									scale: 1.04,
									zIndex: 30
								} : void 0,
								initial: {
									opacity: 0,
									x: 24,
									y: 16
								},
								animate: active ? {
									opacity: 1,
									x: 0,
									y: 0
								} : {
									opacity: 0,
									x: 24,
									y: 16
								},
								transition: {
									duration: .65,
									delay: .38,
									ease: [
										.16,
										1,
										.3,
										1
									]
								},
								style: { rotate: canDrag ? 4 : 2 },
								className: `${cardBase} flex flex-col items-center ${canDrag ? "cursor-grab active:cursor-grabbing" : ""} lg:pointer-events-auto lg:absolute lg:right-2 lg:top-[12%] lg:w-[265px]`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#0A66C2]/40 bg-[#0A66C2]/15 text-[#60a5fa] sm:h-9 sm:w-9",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BriefcaseBusiness, {
											size: 15,
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#60a5fa] sm:mt-2.5",
										children: "Experience"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "mt-0.5 font-display text-sm font-medium text-fg sm:mt-1",
										children: "Internship Role"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted",
										children: "Company Name Placeholder"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted/80 sm:mt-2",
										children: "Month Year — Month Year"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted sm:mt-2 sm:line-clamp-none",
										children: "Short editable description of role and work."
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-20 my-2 flex flex-col items-center text-center lg:my-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
									src: linkedin_default,
									alt: "LinkedIn",
									width: 56,
									height: 56,
									initial: {
										opacity: 0,
										scale: .75
									},
									animate: active ? {
										opacity: 1,
										scale: 1
									} : {
										opacity: 0,
										scale: .75
									},
									transition: {
										duration: .55,
										ease: [
											.16,
											1,
											.3,
											1
										]
									},
									className: "mb-2 h-12 w-12 sm:mb-3 sm:h-14 sm:w-14"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandwrittenHeading, {
									text: "LinkedIn",
									active,
									accentColor: "#0A66C2",
									showUnderline: false,
									gradientClassName: "bg-gradient-to-r from-[#ffffff] via-[#60a5fa] to-[#0A66C2] bg-clip-text text-transparent"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
									initial: {
										opacity: 0,
										y: 12
									},
									animate: active ? {
										opacity: 1,
										y: 0
									} : {
										opacity: 0,
										y: 12
									},
									transition: {
										duration: .5,
										delay: .55,
										ease: [
											.16,
											1,
											.3,
											1
										]
									},
									className: "mt-3 sm:mt-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MagneticButton, {
										href: siteConfig.linkedin.url,
										external: true,
										className: "!border-[#0A66C2] !bg-[#0A66C2] !text-white hover:!bg-transparent hover:!text-white",
										children: "Connect"
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid w-full grid-cols-2 items-start gap-2.5 sm:gap-4 lg:contents",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
								drag: canDrag,
								dragConstraints: stageRef,
								dragElastic: .14,
								dragMomentum: false,
								whileHover: canDrag ? {
									scale: 1.04,
									zIndex: 30
								} : void 0,
								initial: {
									opacity: 0,
									x: -20,
									y: 24
								},
								animate: active ? {
									opacity: 1,
									x: 0,
									y: 0
								} : {
									opacity: 0,
									x: -20,
									y: 24
								},
								transition: {
									duration: .65,
									delay: .5,
									ease: [
										.16,
										1,
										.3,
										1
									]
								},
								style: { rotate: canDrag ? 3 : 2 },
								className: `${cardBase} flex flex-col items-center ${canDrag ? "cursor-grab active:cursor-grabbing" : ""} lg:pointer-events-auto lg:absolute lg:bottom-[10%] lg:left-6 lg:w-[250px]`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#0A66C2]/40 bg-[#0A66C2]/15 text-[#60a5fa] sm:h-9 sm:w-9",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
											size: 15,
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#60a5fa] sm:mt-2.5",
										children: "Education"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "mt-0.5 font-display text-sm font-medium text-fg sm:mt-1",
										children: "College Placeholder"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted",
										children: "Course or Degree"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted/80 sm:mt-2",
										children: "Year — Year"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.article, {
								drag: canDrag,
								dragConstraints: stageRef,
								dragElastic: .14,
								dragMomentum: false,
								whileHover: canDrag ? {
									scale: 1.04,
									zIndex: 30
								} : void 0,
								initial: {
									opacity: 0,
									x: 20,
									y: 24
								},
								animate: active ? {
									opacity: 1,
									x: 0,
									y: 0
								} : {
									opacity: 0,
									x: 20,
									y: 24
								},
								transition: {
									duration: .65,
									delay: .62,
									ease: [
										.16,
										1,
										.3,
										1
									]
								},
								style: { rotate: canDrag ? -5 : -2 },
								className: `rounded-2xl border border-white/10 bg-[#0d1118]/88 p-2 shadow-[0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors duration-300 hover:border-[#0A66C2]/60 sm:p-2.5 ${canDrag ? "cursor-grab active:cursor-grabbing" : ""} lg:pointer-events-auto lg:absolute lg:bottom-[8%] lg:right-6 lg:w-[255px]`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/images/scrap-paper.jpg",
									alt: "Certificate",
									draggable: false,
									className: "h-auto w-full rounded-xl object-contain"
								})
							})]
						})
					]
				})
			})
		]
	});
}
function ConnectStage() {
	const stageRef = (0, import_react.useRef)(null);
	const [activeScene, setActiveScene] = (0, import_react.useState)(0);
	const ready = useLenisReady();
	const reduced = useReducedMotion();
	(0, import_react.useEffect)(() => {
		const stage = stageRef.current;
		if (!ready || reduced || !stage) return;
		let revert = () => {};
		let cancelled = false;
		(async () => {
			const { default: gsap } = await import("../_libs/gsap.mjs").then((n) => n.i);
			const { ScrollTrigger } = await import("../_libs/gsap.mjs").then((n) => n.n);
			if (cancelled || !stageRef.current) return;
			gsap.registerPlugin(ScrollTrigger);
			const ctx = gsap.context(() => {
				const l0 = stage.querySelector("[data-connect-layer=\"0\"]");
				const l1 = stage.querySelector("[data-connect-layer=\"1\"]");
				const l2 = stage.querySelector("[data-connect-layer=\"2\"]");
				if (!l0 || !l1 || !l2) return;
				gsap.set(l0, {
					opacity: 1,
					scale: 1,
					yPercent: 0,
					force3D: true,
					pointerEvents: "auto",
					zIndex: 3
				});
				gsap.set(l1, {
					opacity: 0,
					scale: .96,
					yPercent: 6,
					force3D: true,
					pointerEvents: "none",
					zIndex: 2
				});
				gsap.set(l2, {
					opacity: 0,
					scale: .96,
					yPercent: 6,
					force3D: true,
					pointerEvents: "none",
					zIndex: 1
				});
				const tl = gsap.timeline({ scrollTrigger: {
					trigger: stage,
					start: "top top",
					end: "+=220%",
					pin: true,
					anticipatePin: 1,
					scrub: .9,
					refreshPriority: -2,
					invalidateOnRefresh: true,
					onUpdate: (self) => {
						const p = self.progress;
						const next = p < .3 ? 0 : p < .72 ? 1 : 2;
						setActiveScene((prev) => prev === next ? prev : next);
						l0.style.pointerEvents = next === 0 ? "auto" : "none";
						l1.style.pointerEvents = next === 1 ? "auto" : "none";
						l2.style.pointerEvents = next === 2 ? "auto" : "none";
						l0.style.zIndex = next === 0 ? "3" : "1";
						l1.style.zIndex = next === 1 ? "3" : "1";
						l2.style.zIndex = next === 2 ? "3" : "1";
					}
				} });
				tl.to(l0, {
					opacity: 0,
					scale: .95,
					yPercent: -4,
					force3D: true,
					duration: .24,
					ease: "power2.inOut"
				}, .24);
				tl.to(l1, {
					opacity: 1,
					scale: 1,
					yPercent: 0,
					force3D: true,
					duration: .24,
					ease: "power2.out"
				}, .26);
				tl.to(l1, {
					opacity: 0,
					scale: .95,
					yPercent: -4,
					force3D: true,
					duration: .24,
					ease: "power2.inOut"
				}, .7);
				tl.to(l2, {
					opacity: 1,
					scale: 1,
					yPercent: 0,
					force3D: true,
					duration: .24,
					ease: "power2.out"
				}, .72);
				tl.to({}, { duration: .06 }, .94);
			}, stage);
			ScrollTrigger.sort();
			ScrollTrigger.refresh();
			const t1 = window.setTimeout(() => {
				ScrollTrigger.sort();
				ScrollTrigger.refresh();
			}, 350);
			revert = () => {
				window.clearTimeout(t1);
				ctx.revert();
			};
		})();
		return () => {
			cancelled = true;
			revert();
		};
	}, [ready, reduced]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: stageRef,
		className: `relative ${reduced ? "" : "h-[100dvh] overflow-hidden"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-connect-layer": "0",
				className: reduced ? "relative" : "absolute inset-0 will-change-transform",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstagramSection, { activeOverride: !reduced ? activeScene === 0 : void 0 })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-connect-layer": "1",
				className: reduced ? "relative" : "absolute inset-0 will-change-transform",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkedInSection, { activeOverride: !reduced ? activeScene === 1 : void 0 })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-connect-layer": "2",
				className: reduced ? "relative" : "absolute inset-0 will-change-transform",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitHubSection, { activeOverride: !reduced ? activeScene === 2 : void 0 })
			})
		]
	});
}
function HeroInlineImage({ src, alt, width, height, rotation, radius, className, slotRef, imgRef, traveling = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		ref: slotRef,
		className: `relative inline-block align-middle ${className}`,
		style: { transform: traveling ? void 0 : `rotate(${rotation}deg)` },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			ref: imgRef,
			src,
			alt,
			width,
			height,
			"data-rotation": traveling ? String(rotation) : void 0,
			"data-radius": traveling ? String(radius) : void 0,
			className: "absolute inset-0 h-full w-full object-cover",
			style: {
				borderRadius: radius,
				transform: traveling ? `rotate(${rotation}deg)` : void 0
			},
			draggable: false
		})
	});
}
var slotSizes = [
	"mx-[0.12em] h-[62px] w-[92px] sm:h-[88px] sm:w-[132px] md:h-[108px] md:w-[164px]",
	"mx-[0.12em] h-[84px] w-[66px] sm:h-[112px] sm:w-[88px] md:h-[136px] md:w-[104px]",
	"mx-[0.12em] h-[58px] w-[88px] sm:h-[78px] sm:w-[124px] md:h-[92px] md:w-[142px]"
];
function Hero({ heroRef, copyRef, setHeroSlot, setImage }) {
	const featured = getFeaturedProjects();
	const reduced = useReducedMotion();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "hero",
		ref: heroRef,
		className: "relative flex min-h-[100svh] flex-col justify-center px-5 pb-12 pt-24 md:h-[100dvh] md:min-h-0 md:px-10 md:pb-10 md:pt-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: copyRef,
			className: "relative",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "max-w-[78rem] font-display text-display font-medium leading-[0.9] tracking-[-0.045em] text-fg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block",
							children: [
								"Hi, I'm",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroInlineImage, {
									src: siteConfig.profileImage,
									alt: "Sample portrait placeholder. Replace with your photo.",
									width: 900,
									height: 1200,
									rotation: -7,
									radius: 18,
									className: "mx-[0.15em] h-[72px] w-[56px] sm:h-[96px] sm:w-[74px] md:h-[118px] md:w-[90px]"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									"data-hero-name": true,
									className: "relative inline-block pb-2 font-script text-[1.15em] font-normal leading-none tracking-normal text-fg",
									children: ["Yugansh Vats", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										"aria-hidden": "true",
										viewBox: "0 0 260 18",
										fill: "none",
										className: "pointer-events-none absolute -bottom-0.5 left-0 h-[0.22em] w-full overflow-visible",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.path, {
											d: "M 4 12 Q 76 3, 146 10 T 256 6",
											stroke: "currentColor",
											strokeOpacity: .85,
											strokeWidth: 3,
											strokeLinecap: "round",
											initial: reduced ? {
												pathLength: 1,
												opacity: 1
											} : {
												pathLength: 0,
												opacity: 0
											},
											animate: {
												pathLength: 1,
												opacity: 1
											},
											transition: {
												pathLength: {
													duration: reduced ? 0 : .9,
													delay: reduced ? 0 : 1.55,
													ease: [
														.16,
														1,
														.3,
														1
													]
												},
												opacity: {
													duration: reduced ? 0 : .25,
													delay: reduced ? 0 : 1.55
												}
											}
										})
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-1 block md:mt-2",
							children: [
								"I design, develop & build",
								" ",
								featured[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroInlineImage, {
									src: featured[0].image,
									alt: featured[0].imageAlt,
									width: featured[0].width,
									height: featured[0].height,
									rotation: featured[0].hero?.rotation ?? 0,
									radius: featured[0].hero?.radius ?? 16,
									className: slotSizes[0] ?? "",
									slotRef: (element) => setHeroSlot(0, element),
									imgRef: (element) => setImage(0, element),
									traveling: true
								}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-1 block md:mt-2",
							children: [
								"digital experiences that",
								" ",
								featured[1] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroInlineImage, {
									src: featured[1].image,
									alt: featured[1].imageAlt,
									width: featured[1].width,
									height: featured[1].height,
									rotation: featured[1].hero?.rotation ?? 0,
									radius: featured[1].hero?.radius ?? 16,
									className: slotSizes[1] ?? "",
									slotRef: (element) => setHeroSlot(1, element),
									imgRef: (element) => setImage(1, element),
									traveling: true
								}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-1 block md:mt-2",
							children: [
								"make ideas come",
								" ",
								featured[2] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroInlineImage, {
									src: featured[2].image,
									alt: featured[2].imageAlt,
									width: featured[2].width,
									height: featured[2].height,
									rotation: featured[2].hero?.rotation ?? 0,
									radius: featured[2].hero?.radius ?? 16,
									className: slotSizes[2] ?? "",
									slotRef: (element) => setHeroSlot(2, element),
									imgRef: (element) => setImage(2, element),
									traveling: true
								}) : null,
								" ",
								"alive."
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted md:mt-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownRight, {
						className: "arrow-bob",
						size: 16,
						"aria-hidden": "true"
					}), "Scroll to see the work move"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "absolute -top-2 right-[8%] hidden text-pin md:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						width: "28",
						height: "28",
						viewBox: "0 0 24 24",
						fill: "currentColor",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14.5 2.2a2.2 2.2 0 0 0-3.1 2.1c0 .3.06.6.16.86L9.2 8.4 6.4 7.2a1 1 0 0 0-1.3.4l-.7 1.3a1 1 0 0 0 .2 1.2l2.6 2.2-.2 3.2a1 1 0 0 0 .5 1l1.4.7 2.4-4.6 3.1 1.4c.2.5.7.9 1.3.9a2.2 2.2 0 0 0 1.6-3.7 2.2 2.2 0 0 0-2.8-.8Z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M11.2 14.6 9.4 21",
							stroke: "currentColor",
							strokeWidth: "1.4",
							fill: "none"
						})]
					})
				})
			]
		})
	});
}
function IntroAnimation() {
	const root = (0, import_react.useRef)(null);
	const backdrop = (0, import_react.useRef)(null);
	const title = (0, import_react.useRef)(null);
	const counter = (0, import_react.useRef)(null);
	const bar = (0, import_react.useRef)(null);
	const [visible, setVisible] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		const key = siteConfig.intro.storageKey;
		if (siteConfig.intro.oncePerSession && sessionStorage.getItem(key) === "1") {
			setVisible(false);
			return;
		}
		document.documentElement.dataset.intro = "1";
		const heroName = document.querySelector("[data-hero-name]");
		const release = () => {
			delete document.documentElement.dataset.intro;
			if (heroName) heroName.style.opacity = "";
			getLenis()?.start();
		};
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let done = false;
		const finish = () => {
			if (done) return;
			done = true;
			sessionStorage.setItem(key, "1");
			release();
			setVisible(false);
		};
		if (reduced) {
			finish();
			return;
		}
		if (heroName) heroName.style.opacity = "0";
		let revert = () => {};
		let cancelled = false;
		import("../_libs/gsap.mjs").then((n) => n.i).then(({ default: gsap }) => {
			if (cancelled || !root.current || !backdrop.current || !title.current || !counter.current || !bar.current) return;
			const countNode = counter.current;
			const barNode = bar.current;
			const titleNode = title.current;
			const backdropNode = backdrop.current;
			const ctx = gsap.context(() => {
				const timeline = gsap.timeline({ onComplete: finish });
				const state = { value: 0 };
				timeline.fromTo(titleNode, {
					opacity: 0,
					y: 24,
					letterSpacing: "0.14em",
					filter: "blur(8px)"
				}, {
					opacity: 1,
					y: 0,
					letterSpacing: "-0.04em",
					filter: "blur(0px)",
					duration: 1.05,
					ease: "power3.out"
				}, 0);
				timeline.to(state, {
					value: 100,
					duration: 1.25,
					ease: "power2.inOut",
					onUpdate: () => {
						const next = Math.round(state.value);
						countNode.textContent = String(next).padStart(3, "0");
						barNode.style.transform = `scaleX(${next / 100})`;
					}
				}, 0);
				timeline.add(() => {
					if (!heroName) return;
					const from = titleNode.getBoundingClientRect();
					const to = heroName.getBoundingClientRect();
					if (from.width < 2 || to.width < 2) return;
					const fromCx = from.left + from.width / 2;
					const fromCy = from.top + from.height / 2;
					const toCx = to.left + to.width / 2;
					const toCy = to.top + to.height / 2;
					const scale = Math.max(.25, Math.min(1.2, to.height / from.height));
					gsap.to(titleNode, {
						x: toCx - fromCx,
						y: toCy - fromCy,
						scale,
						opacity: 0,
						duration: .72,
						ease: "power4.inOut"
					});
					gsap.to(heroName, {
						opacity: 1,
						duration: .45,
						delay: .38,
						ease: "power2.out"
					});
				}, "+=0.08");
				timeline.to([
					countNode,
					barNode.parentElement,
					root.current?.querySelector("[data-intro-chrome]")
				].filter(Boolean), {
					opacity: 0,
					duration: .35,
					ease: "power2.out"
				}, "<");
				timeline.to(backdropNode, {
					opacity: 0,
					duration: .65,
					ease: "power3.inOut"
				}, "<+=0.05");
				timeline.to({}, { duration: .75 });
			}, root);
			revert = () => ctx.revert();
		});
		const safety = window.setTimeout(finish, 4200);
		return () => {
			cancelled = true;
			window.clearTimeout(safety);
			revert();
			release();
		};
	}, []);
	if (!visible) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: root,
		className: "fixed inset-0 z-[75] flex items-center justify-center text-fg",
		role: "dialog",
		"aria-label": "Introduction",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: backdrop,
				className: "absolute inset-0 bg-bg"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-intro-chrome": true,
				className: "pointer-events-none absolute inset-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "absolute left-5 top-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted md:left-10",
						children: "Portfolio"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						ref: counter,
						className: "absolute bottom-6 right-5 font-mono text-xs tracking-[0.18em] md:right-10",
						children: "000"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute bottom-0 left-0 h-px w-full bg-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							ref: bar,
							className: "block h-full w-full origin-left scale-x-0 bg-fg"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				ref: title,
				style: { opacity: 0 },
				className: "relative z-10 px-5 text-center font-script text-[clamp(3.2rem,12vw,8.5rem)] font-normal leading-[0.95] tracking-normal md:px-10",
				children: siteConfig.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "absolute right-5 top-5 z-20 rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors hover:bg-fg hover:text-bg",
				onClick: () => {
					sessionStorage.setItem(siteConfig.intro.storageKey, "1");
					delete document.documentElement.dataset.intro;
					const heroName = document.querySelector("[data-hero-name]");
					if (heroName) heroName.style.opacity = "";
					getLenis()?.start();
					setVisible(false);
				},
				children: "Skip"
			})
		]
	});
}
function ProjectCard({ project, featuredIndex, setProjectSlot, setMeta, cardRef }) {
	const featured = featuredIndex !== null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		ref: cardRef,
		className: `w-[78vw] max-w-[480px] shrink-0 select-none sm:w-[50vw] md:w-[38vw] lg:w-[34vw] ${featured ? "is-featured" : ""}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/projects/$slug",
			params: { slug: project.slug },
			className: "group block",
			"aria-label": `View project ${project.title}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: (element) => {
					if (featuredIndex !== null) setProjectSlot(featuredIndex, element);
				},
				"data-radius": "22",
				className: "relative h-[240px] w-full overflow-hidden rounded-[22px] border border-line bg-card sm:h-[290px] md:h-[340px] lg:h-[370px]",
				children: [
					featured ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: project.image,
						alt: project.imageAlt,
						width: project.width,
						height: project.height,
						loading: "lazy",
						draggable: false,
						className: "h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/25" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "pointer-events-none absolute bottom-4 right-4 z-10 flex translate-y-2 items-center gap-2 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-fg opacity-0 backdrop-blur-md transition duration-500 group-hover:translate-y-0 group-hover:opacity-100",
						children: ["View Project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
							size: 13,
							"aria-hidden": "true"
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: (element) => {
					if (featuredIndex !== null) setMeta(featuredIndex, element);
				},
				className: "card-meta-reveal pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xl tracking-tight text-fg sm:text-2xl",
						children: project.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-[11px] text-muted",
						children: project.number
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 line-clamp-2 text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-fg",
					children: project.summary
				})]
			})]
		})
	});
}
function ProjectGallery({ sectionRef, setProjectSlot, setMeta }) {
	const heading = (0, import_react.useRef)(null);
	const subtitle = (0, import_react.useRef)(null);
	const stageRef = (0, import_react.useRef)(null);
	const cardRefs = (0, import_react.useRef)([]);
	const hoveredRef = (0, import_react.useRef)(false);
	const suppressClickUntilRef = (0, import_react.useRef)(0);
	const ready = useLenisReady();
	const reduced = useReducedMotion();
	const carouselItems = (0, import_react.useMemo)(() => {
		let featuredCursor = 0;
		const primary = projects.map((project) => ({
			key: `primary-${project.slug}`,
			project,
			featuredIndex: project.hero ? featuredCursor++ : null
		}));
		const clone = projects.map((project) => ({
			key: `clone-${project.slug}`,
			project,
			featuredIndex: null
		}));
		return [...primary, ...clone];
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready || reduced || !heading.current) return;
		const element = heading.current;
		const sub = subtitle.current;
		let revert = () => {};
		let cancelled = false;
		(async () => {
			const { default: gsap } = await import("../_libs/gsap.mjs").then((n) => n.i);
			const { ScrollTrigger } = await import("../_libs/gsap.mjs").then((n) => n.n);
			if (cancelled) return;
			gsap.registerPlugin(ScrollTrigger);
			const ctx = gsap.context(() => {
				const chars = element.querySelectorAll("[data-char]");
				gsap.fromTo(chars, {
					yPercent: 115,
					opacity: 0,
					rotateX: -25
				}, {
					yPercent: 0,
					opacity: 1,
					rotateX: 0,
					duration: .9,
					stagger: .045,
					ease: "power4.out",
					scrollTrigger: {
						trigger: element,
						start: "top 86%",
						once: true
					}
				});
				if (sub) gsap.fromTo(sub, {
					y: 18,
					opacity: 0
				}, {
					y: 0,
					opacity: 1,
					duration: .8,
					delay: .2,
					ease: "power3.out",
					scrollTrigger: {
						trigger: element,
						start: "top 86%",
						once: true
					}
				});
			});
			revert = () => ctx.revert();
		})();
		return () => {
			cancelled = true;
			revert();
		};
	}, [ready, reduced]);
	(0, import_react.useEffect)(() => {
		const stage = stageRef.current;
		if (!stage) return;
		const cards = cardRefs.current.filter((el) => Boolean(el));
		if (cards.length === 0) return;
		const count = cards.length;
		let cardWidth = cards[0].offsetWidth || 420;
		let gap = window.innerWidth >= 768 ? 32 : 20;
		let step = cardWidth + gap;
		let totalWidth = count * step;
		const wrapOffset = (val) => (val % totalWidth + totalWidth) % totalWidth;
		const measure = () => {
			cardWidth = cards[0]?.offsetWidth || 420;
			gap = window.innerWidth >= 768 ? 32 : 20;
			step = cardWidth + gap;
			totalWidth = count * step;
		};
		let offset = step;
		let currentSpeed = 0;
		let velocity = 0;
		let dragging = false;
		let pointerId = null;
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
				let rawX = ((i * step - offset) % totalWidth + totalWidth) % totalWidth;
				if (rawX > totalWidth / 2) rawX -= totalWidth;
				const dist = Math.abs(rawX) / step;
				const t = Math.min(1, dist);
				const scale = 1 - .14 * t;
				const z = -90 * t;
				const grayscale = Math.min(1, t * 1.15);
				const brightness = 1 - .44 * t;
				const blur = t * 2.4;
				const opacity = 1 - .24 * Math.min(1, dist / 1.6);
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
		const onPointerDown = (e) => {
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
		const onPointerMove = (e) => {
			if (!dragging || pointerId !== null && e.pointerId !== pointerId) return;
			const now = performance.now();
			const dt = Math.max(.004, (now - lastTime) / 1e3);
			const dx = e.clientX - lastX;
			lastX = e.clientX;
			lastTime = now;
			dragDistance += Math.abs(dx);
			offset = wrapOffset(offset - dx);
			const instV = Math.max(-3400, Math.min(3400, -dx / dt));
			velocity = velocity * .55 + instV * .45;
			layout();
		};
		const endDrag = (e) => {
			if (!dragging || pointerId !== null && e.pointerId !== pointerId) return;
			dragging = false;
			pointerId = null;
			stage.classList.remove("cursor-grabbing");
			if (dragDistance > 8) suppressClickUntilRef.current = performance.now() + 200;
			if (performance.now() - lastTime > 85) velocity = 0;
		};
		const onWheel = (e) => {
			if (!(Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey && Math.abs(e.deltaY) > 0)) return;
			e.preventDefault();
			const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
			offset = wrapOffset(offset + delta * .9);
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
		const io = new IntersectionObserver((entries) => {
			active = entries.some((entry) => entry.isIntersecting);
		}, { threshold: .25 });
		io.observe(stage);
		const tick = (now) => {
			const dt = Math.min(.05, (now - last) / 1e3);
			last = now;
			if (!dragging) {
				if (Math.abs(velocity) > 6) {
					offset = wrapOffset(offset + velocity * dt);
					velocity *= Math.exp(-3.4 * dt);
					layout();
				} else {
					velocity = 0;
					const canAutoPlay = !reduced && active && !hoveredRef.current && now >= wheelPauseUntil;
					const baseSpeed = window.innerWidth >= 768 ? 58 : 44;
					currentSpeed += ((canAutoPlay ? baseSpeed : 0) - currentSpeed) * Math.min(1, dt * 4.5);
					if (Math.abs(currentSpeed) > .05) {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "projects",
		ref: sectionRef,
		className: "overflow-hidden pb-24 pt-16 md:pb-32 md:pt-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-12 flex flex-col gap-4 px-5 md:mb-16 md:flex-row md:items-end md:justify-between md:px-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				ref: heading,
				className: "overflow-hidden font-display text-section font-medium leading-[0.88] tracking-[-0.045em]",
				children: "PROJECTS".split("").map((char, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "inline-block overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-char": true,
						className: "inline-block",
						children: char
					})
				}, `${char}-${index}`))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				ref: subtitle,
				className: "max-w-xs text-sm text-muted",
				children: "A collection of things I've built, explored, and experimented with."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: stageRef,
			onMouseEnter: () => {
				hoveredRef.current = true;
			},
			onMouseLeave: () => {
				hoveredRef.current = false;
			},
			onDragStart: (e) => e.preventDefault(),
			onClickCapture: (e) => {
				if (performance.now() < suppressClickUntilRef.current) {
					e.preventDefault();
					e.stopPropagation();
				}
			},
			className: "relative h-[370px] w-full cursor-grab select-none overflow-hidden sm:h-[420px] md:h-[470px] lg:h-[500px]",
			style: {
				perspective: "1200px",
				touchAction: "pan-y"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative h-full w-full",
				style: { transformStyle: "preserve-3d" },
				children: carouselItems.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: (el) => {
						cardRefs.current[idx] = el;
					},
					className: "absolute left-1/2 top-0 will-change-transform",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, {
						project: item.project,
						featuredIndex: item.featuredIndex,
						setProjectSlot,
						setMeta
					})
				}, item.key))
			})
		})]
	});
}
var vscodePath = "M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z";
function skill(id, name, categories, icon, hexOverride) {
	return {
		id,
		name,
		categories,
		hex: hexOverride ?? icon.hex,
		path: icon.path
	};
}
var skillFilters = [
	"All",
	"Frontend",
	"Backend",
	"Tools",
	"Languages"
];
var skills = [
	skill("html", "HTML5", ["Languages"], siHtml5),
	skill("css", "CSS3", ["Languages"], siCss),
	skill("js", "JavaScript", ["Languages"], siJavascript),
	skill("ts", "TypeScript", ["Languages"], siTypescript),
	skill("python", "Python", ["Languages"], siPython),
	skill("cpp", "C++", ["Languages"], siCplusplus),
	skill("java", "Java", ["Languages"], siOpenjdk, "ED8B00"),
	skill("react", "React", ["Frontend"], siReact),
	skill("next", "Next.js", ["Frontend"], siNextdotjs),
	skill("tailwind", "Tailwind CSS", ["Frontend"], siTailwindcss),
	skill("bootstrap", "Bootstrap", ["Frontend"], siBootstrap),
	skill("node", "Node.js", ["Backend"], siNodedotjs),
	skill("express", "Express.js", ["Backend"], siExpress),
	skill("mongo", "MongoDB", ["Backend"], siMongodb),
	skill("mysql", "MySQL", ["Backend"], siMysql),
	skill("firebase", "Firebase", ["Backend"], siFirebase),
	skill("git", "Git", ["Tools"], siGit),
	skill("github", "GitHub", ["Tools"], siGithub),
	{
		id: "vscode",
		name: "VS Code",
		categories: ["Tools"],
		hex: "007ACC",
		path: vscodePath
	},
	skill("figma", "Figma", ["Tools"], siFigma),
	skill("postman", "Postman", ["Tools"], siPostman)
];
function filterSkills(filter) {
	if (filter === "All") return skills;
	return skills.filter((item) => item.categories.includes(filter));
}
function readable(hex) {
	const value = Number.parseInt(hex, 16);
	if (Number.isNaN(value)) return "FFFFFF";
	const r = value >> 16 & 255;
	const g = value >> 8 & 255;
	const b = value & 255;
	return .2126 * r + .7152 * g + .0722 * b < 28 ? "F4F4F5" : hex;
}
function SkillCard({ skill, colored }) {
	const [hover, setHover] = (0, import_react.useState)(false);
	const showColor = colored || hover;
	const brandHex = `#${readable(skill.hex)}`;
	const fill = showColor ? brandHex : "currentColor";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		"data-skill-card": true,
		"data-skill-id": skill.id,
		"data-color": brandHex,
		onMouseEnter: () => setHover(true),
		onMouseLeave: () => setHover(false),
		onFocus: () => setHover(true),
		onBlur: () => setHover(false),
		tabIndex: 0,
		className: "group relative flex h-[132px] w-[150px] shrink-0 flex-col justify-between rounded-2xl border border-line bg-card p-4 text-fg outline-none transition-[border-color,background-color,box-shadow] duration-300 hover:border-white/30 hover:bg-bg-2 sm:h-[164px] sm:w-[192px] sm:p-5 md:h-[172px] md:w-[210px] md:p-6",
		style: colored ? {
			borderColor: `${brandHex}40`,
			boxShadow: `0 0 28px ${brandHex}14`
		} : void 0,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `flex items-center justify-start transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${colored ? "scale-125 origin-left" : "group-hover:scale-110 origin-left"}`,
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 24 24",
				className: "h-7 w-7 sm:h-8 sm:w-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: skill.path,
					fill,
					className: "transition-colors duration-300"
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `font-display tracking-tight transition-colors duration-300 ${colored ? "text-sm font-medium text-fg sm:text-[15px]" : "text-xs text-fg/90 sm:text-sm"}`,
			children: skill.name
		})]
	});
}
var Dust = class {
	canvas;
	particles = [];
	raf = 0;
	last = 0;
	running = false;
	constructor(canvas) {
		this.canvas = canvas;
	}
	clear() {
		this.particles = [];
	}
	stop() {
		this.running = false;
		cancelAnimationFrame(this.raf);
		const ctx = this.canvas.getContext("2d");
		if (ctx) ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
	}
	cap() {
		return window.matchMedia("(max-width: 767px)").matches ? 280 : 720;
	}
	perCard() {
		return window.matchMedia("(max-width: 767px)").matches ? 18 : 42;
	}
	origin() {
		return this.canvas.getBoundingClientRect();
	}
	disintegrate(element, color) {
		const host = this.origin();
		const rect = element.getBoundingClientRect();
		const room = this.cap() - this.particles.length;
		const count = Math.max(0, Math.min(this.perCard(), room));
		const cx = rect.left - host.left + rect.width / 2;
		const cy = rect.top - host.top + rect.height / 2;
		for (let i = 0; i < count; i += 1) {
			const x = rect.left - host.left + Math.random() * rect.width;
			const y = rect.top - host.top + Math.random() * rect.height;
			const angle = Math.atan2(y - cy, x - cx) + (Math.random() - .5) * .7;
			const speed = 32 + Math.random() * 115;
			const max = .85 + Math.random() * .3;
			this.particles.push({
				mode: "out",
				x,
				y,
				sx: x,
				sy: y,
				tx: x,
				ty: y,
				vx: Math.cos(angle) * speed,
				vy: Math.sin(angle) * speed - 18,
				life: max,
				max,
				size: 1.1 + Math.random() * 1.9,
				color
			});
		}
		this.kick();
	}
	reconstruct(element, color) {
		const host = this.origin();
		const rect = element.getBoundingClientRect();
		const room = this.cap() - this.particles.length;
		const count = Math.max(0, Math.min(this.perCard(), room));
		for (let i = 0; i < count; i += 1) {
			const tx = rect.left - host.left + Math.random() * rect.width;
			const ty = rect.top - host.top + Math.random() * rect.height;
			const angle = Math.random() * Math.PI * 2;
			const dist = 55 + Math.random() * 125;
			const x = tx + Math.cos(angle) * dist;
			const y = ty + Math.sin(angle) * dist;
			const max = .76 + Math.random() * .24;
			this.particles.push({
				mode: "in",
				x,
				y,
				sx: x,
				sy: y,
				tx,
				ty,
				vx: 0,
				vy: 0,
				life: max,
				max,
				size: 1.1 + Math.random() * 1.8,
				color
			});
		}
		this.kick();
	}
	kick() {
		if (this.running) return;
		this.running = true;
		this.last = performance.now();
		const loop = (now) => {
			if (!this.running) return;
			const dt = Math.min(.032, (now - this.last) / 1e3);
			this.last = now;
			this.step(dt);
			if (this.particles.length === 0) {
				this.running = false;
				return;
			}
			this.raf = requestAnimationFrame(loop);
		};
		this.raf = requestAnimationFrame(loop);
	}
	step(dt) {
		const ctx = this.canvas.getContext("2d");
		if (!ctx) return;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const viewW = this.canvas.width / dpr;
		const viewH = this.canvas.height / dpr;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, viewW, viewH);
		const next = [];
		for (const particle of this.particles) {
			particle.life -= dt;
			if (particle.life <= 0) continue;
			let alpha = 0;
			if (particle.mode === "in") {
				const t = 1 - particle.life / particle.max;
				const eased = 1 - Math.pow(1 - t, 3);
				particle.x = particle.sx + (particle.tx - particle.sx) * eased;
				particle.y = particle.sy + (particle.ty - particle.sy) * eased;
				alpha = Math.sin(t * Math.PI) * .9;
			} else {
				const drag = Math.max(0, 1 - 1.65 * dt);
				particle.vx *= drag;
				particle.vy *= drag;
				particle.vy -= 14 * dt;
				particle.vx += Math.sin(particle.y * .025 + particle.x * .015) * 10 * dt;
				particle.x += particle.vx * dt;
				particle.y += particle.vy * dt;
				const ratio = Math.max(0, particle.life / particle.max);
				alpha = ratio * ratio * .9;
			}
			ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
			ctx.fillStyle = particle.color;
			ctx.beginPath();
			ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
			ctx.fill();
			next.push(particle);
		}
		ctx.globalAlpha = 1;
		this.particles = next;
	}
	resize(width, height) {
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		this.canvas.width = Math.max(1, Math.floor(width * dpr));
		this.canvas.height = Math.max(1, Math.floor(height * dpr));
		this.canvas.style.width = `${width}px`;
		this.canvas.style.height = `${height}px`;
	}
};
var ParticleCanvas = (0, import_react.forwardRef)(function ParticleCanvas({ watch }, ref) {
	const canvasRef = (0, import_react.useRef)(null);
	const dustRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		const parent = canvas?.parentElement;
		if (!canvas || !parent) return;
		const dust = new Dust(canvas);
		dustRef.current = dust;
		const resize = () => {
			const rect = parent.getBoundingClientRect();
			dust.resize(rect.width, rect.height);
		};
		resize();
		const observer = new ResizeObserver(resize);
		observer.observe(parent);
		return () => {
			observer.disconnect();
			dust.stop();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const parent = canvasRef.current?.parentElement;
		if (!parent || !dustRef.current) return;
		const rect = parent.getBoundingClientRect();
		dustRef.current.resize(rect.width, rect.height);
	}, [watch]);
	(0, import_react.useImperativeHandle)(ref, () => ({
		burstOut: (element, color) => dustRef.current?.disintegrate(element, color),
		burstIn: (element, color) => dustRef.current?.reconstruct(element, color),
		clear: () => dustRef.current?.clear()
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref: canvasRef,
		className: "pointer-events-none absolute inset-0 z-10",
		"aria-hidden": "true"
	});
});
function repeatToFill(items, minCount) {
	if (items.length === 0) return [];
	const repeats = Math.max(2, Math.ceil(minCount / items.length));
	const out = [];
	for (let i = 0; i < repeats; i += 1) out.push(...items);
	return out;
}
function getVisibleCards(container) {
	if (!container) return [];
	const bounds = container.getBoundingClientRect();
	return Array.from(container.querySelectorAll("[data-skill-card]")).filter((card) => {
		const r = card.getBoundingClientRect();
		return r.right >= bounds.left - 60 && r.left <= bounds.right + 60;
	});
}
function Skills() {
	const [filter, setFilter] = (0, import_react.useState)("All");
	const [paused, setPaused] = (0, import_react.useState)(false);
	const [pill, setPill] = (0, import_react.useState)({
		left: 0,
		width: 0
	});
	const reduced = useReducedMotion();
	const marqueeWrapRef = (0, import_react.useRef)(null);
	const trackRef = (0, import_react.useRef)(null);
	const dust = (0, import_react.useRef)(null);
	const token = (0, import_react.useRef)(0);
	const skipEnter = (0, import_react.useRef)(true);
	const prevHeightRef = (0, import_react.useRef)(null);
	const visible = (0, import_react.useMemo)(() => filterSkills(filter), [filter]);
	const { topRow, bottomRow, topDuration, bottomDuration } = (0, import_react.useMemo)(() => {
		const allSkills = filterSkills("All");
		const topBase = allSkills.filter((_, index) => index % 2 === 0);
		const bottomBase = allSkills.filter((_, index) => index % 2 === 1);
		const topFilled = repeatToFill(topBase, 10);
		const bottomFilled = repeatToFill(bottomBase, 10);
		return {
			topRow: topFilled,
			bottomRow: bottomFilled,
			topDuration: `${Math.max(36, topFilled.length * 4.4)}s`,
			bottomDuration: `${Math.max(36, bottomFilled.length * 4.4)}s`
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const updatePill = () => {
			const track = trackRef.current;
			const button = track?.querySelector(`[data-filter="${filter}"]`);
			if (!track || !button) return;
			const parent = track.getBoundingClientRect();
			const rect = button.getBoundingClientRect();
			setPill({
				left: rect.left - parent.left + track.scrollLeft,
				width: rect.width
			});
		};
		updatePill();
		window.addEventListener("resize", updatePill);
		return () => window.removeEventListener("resize", updatePill);
	}, [filter]);
	(0, import_react.useLayoutEffect)(() => {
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
			gsapWithCSS.set(wrap, { clearProps: "height" });
			if (cards.length > 0) gsapWithCSS.set(cards, {
				opacity: 1,
				scale: 1,
				y: 0,
				filter: "none"
			});
			return;
		}
		if (prevHeight !== null && Math.abs(prevHeight - nextHeight) > 2) gsapWithCSS.fromTo(wrap, { height: prevHeight }, {
			height: nextHeight,
			duration: .48,
			ease: "power3.out",
			clearProps: "height"
		});
		if (cards.length > 0) {
			gsapWithCSS.set(cards, {
				opacity: 0,
				scale: .86,
				y: 18,
				filter: "blur(6px)"
			});
			cards.slice(0, 14).forEach((card) => {
				dust.current?.burstIn(card, card.dataset.color || "#ffffff");
			});
			gsapWithCSS.to(cards, {
				opacity: 1,
				scale: 1,
				y: 0,
				filter: "blur(0px)",
				duration: .64,
				stagger: {
					amount: .24,
					from: "start"
				},
				delay: .08,
				ease: "power4.out",
				clearProps: "transform,filter,opacity",
				onComplete: () => {
					if (my !== token.current) return;
				}
			});
		}
	}, [filter, reduced]);
	const select = (next) => {
		if (next === filter) return;
		const my = ++token.current;
		const wrap = marqueeWrapRef.current;
		gsapWithCSS.killTweensOf("[data-skill-card]");
		if (wrap) gsapWithCSS.killTweensOf(wrap);
		if (!wrap || reduced) {
			setFilter(next);
			return;
		}
		prevHeightRef.current = wrap.offsetHeight;
		if (filter === "All") setPaused(true);
		const cards = getVisibleCards(wrap);
		if (cards.length === 0) {
			setFilter(next);
			return;
		}
		cards.slice(0, 16).forEach((card) => {
			dust.current?.burstOut(card, card.dataset.color || "#ffffff");
		});
		gsapWithCSS.to(cards, {
			opacity: 0,
			scale: .85,
			y: -10,
			filter: "blur(6px)",
			duration: .36,
			stagger: {
				amount: .14,
				from: "center"
			},
			ease: "power2.inOut"
		}).then(() => {
			if (my !== token.current) return;
			setFilter(next);
		});
	};
	const isAll = filter === "All";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "skills",
		className: "relative py-24 md:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center px-5 text-center md:px-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-skills-heading-slot": true,
				className: "relative mx-auto h-[72px] w-[288px] sm:h-[115px] sm:w-[460px] md:h-[145px] md:w-[580px] lg:h-[165px] lg:w-[660px]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "sr-only",
					children: "SKILLS"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: trackRef,
				"data-skills-filters": true,
				className: "relative mx-auto mt-8 flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-line bg-card/80 p-1.5 backdrop-blur-md",
				role: "tablist",
				"aria-label": "Filter skills",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "absolute top-1.5 h-[calc(100%-12px)] rounded-full bg-fg transition-[left,width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
					style: {
						left: pill.left,
						width: pill.width
					}
				}), skillFilters.map((item) => {
					const selected = filter === item;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"data-filter": item,
						"aria-selected": selected,
						className: `relative z-10 shrink-0 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 ${selected ? "font-medium text-bg" : "text-muted hover:text-fg"}`,
						onClick: () => select(item),
						children: item
					}, item);
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: marqueeWrapRef,
			"data-skills-marquee": true,
			className: "relative mt-10 overflow-hidden py-4 md:mt-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ParticleCanvas, {
				ref: dust,
				watch: filter
			}), isAll ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-bg to-transparent sm:w-20"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-bg to-transparent sm:w-20"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "marquee-track-rtl",
						style: {
							"--marquee-duration": topDuration,
							animationPlayState: paused ? "paused" : "running"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4",
							children: topRow.map((skill, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillCard, {
								skill,
								colored: false
							}, `top-a-${skill.id}-${idx}`))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4",
							"aria-hidden": "true",
							children: topRow.map((skill, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillCard, {
								skill,
								colored: false
							}, `top-b-${skill.id}-${idx}`))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 overflow-hidden sm:mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "marquee-track-ltr",
						style: {
							"--marquee-duration": bottomDuration,
							animationPlayState: paused ? "paused" : "running"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4",
							children: bottomRow.map((skill, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillCard, {
								skill,
								colored: false
							}, `bot-a-${skill.id}-${idx}`))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4",
							"aria-hidden": "true",
							children: bottomRow.map((skill, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillCard, {
								skill,
								colored: false
							}, `bot-b-${skill.id}-${idx}`))
						})]
					})
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-skills-static-grid": true,
				className: "mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-3 px-5 sm:gap-4 md:px-10",
				children: visible.map((skill) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillCard, {
					skill,
					colored: true
				}, `static-${skill.id}`))
			})]
		})]
	});
}
function Home() {
	const ready = useLenisReady();
	const reduced = useReducedMotion();
	const stage = (0, import_react.useRef)(null);
	const inner = (0, import_react.useRef)(null);
	const hero = (0, import_react.useRef)(null);
	const heroCopy = (0, import_react.useRef)(null);
	const projects = (0, import_react.useRef)(null);
	const heroSlots = (0, import_react.useRef)([]);
	const projectSlots = (0, import_react.useRef)([]);
	const images = (0, import_react.useRef)([]);
	const metas = (0, import_react.useRef)([]);
	(0, import_react.useEffect)(() => {
		if (!ready || !stage.current || !inner.current || !hero.current || !projects.current) return;
		const stageEl = stage.current;
		const innerEl = inner.current;
		const heroEl = hero.current;
		const projectsEl = projects.current;
		let cleanup = () => {};
		let cancelled = false;
		import("./heroTransition-BZ7vx4gE.mjs").then(({ setupHeroTransition }) => {
			if (cancelled) return;
			const imgs = images.current.filter((img) => Boolean(img));
			const slots = heroSlots.current.filter((slot) => Boolean(slot));
			const cards = projectSlots.current.filter((slot) => Boolean(slot));
			const metaNodes = metas.current.filter((node) => Boolean(node));
			if (reduced) {
				cleanup = setupHeroTransition({
					stage: stageEl,
					inner: innerEl,
					hero: heroEl,
					heroCopy: heroCopy.current,
					projects: projectsEl,
					heroSlots: slots,
					projectSlots: cards,
					images: imgs,
					metas: metaNodes
				});
				return;
			}
			cleanup = setupHeroTransition({
				stage: stageEl,
				inner: innerEl,
				hero: heroEl,
				heroCopy: heroCopy.current,
				projects: projectsEl,
				heroSlots: slots,
				projectSlots: cards,
				images: imgs,
				metas: metaNodes
			});
		});
		return () => {
			cancelled = true;
			cleanup();
		};
	}, [ready, reduced]);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		const hash = window.location.hash.replace("#", "");
		if (!hash) return;
		const timer = window.setTimeout(() => scrollToSection(hash), 350);
		return () => window.clearTimeout(timer);
	}, [ready]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IntroAnimation, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				id: "work-stage",
				ref: stage,
				className: "hero-stage",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: inner,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {
						heroRef: (element) => {
							hero.current = element;
						},
						copyRef: (element) => {
							heroCopy.current = element;
						},
						setHeroSlot: (index, element) => {
							heroSlots.current[index] = element;
						},
						setImage: (index, element) => {
							images.current[index] = element;
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectGallery, {
						sectionRef: (element) => {
							projects.current = element;
						},
						setProjectSlot: (index, element) => {
							projectSlots.current[index] = element;
						},
						setMeta: (index, element) => {
							metas.current[index] = element;
						}
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AboutToSkillsWave, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skills, {})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Certificates, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "connect",
				className: "border-t border-line",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-5 pb-12 pt-20 md:px-10 md:pb-16 md:pt-28",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-script text-[clamp(3.6rem,9.5vw,8.5rem)] font-normal leading-[0.95] tracking-normal text-fg",
						children: "Let's Connect"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectStage, {})]
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
}
var SplitComponent = Home;
//#endregion
export { SplitComponent as component };
