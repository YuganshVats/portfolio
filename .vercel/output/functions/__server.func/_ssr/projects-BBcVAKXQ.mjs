import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as ArrowUp, _ as Copy, y as Check } from "../_libs/lucide-react.mjs";
import { i as AnimatePresence } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { c as scrollToTarget, i as useReducedMotion, r as siteConfig, s as scrollToSection } from "./router-CUwGLJNP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/projects-BBcVAKXQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useInView(options) {
	const { once = true, threshold = .35 } = options ?? {};
	const ref = (0, import_react.useRef)(null);
	const [inView, setInView] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const element = ref.current;
		if (!element) return;
		const observer = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) {
				setInView(true);
				if (once) observer.disconnect();
			} else if (!once) setInView(false);
		}, { threshold });
		observer.observe(element);
		return () => observer.disconnect();
	}, [once, threshold]);
	return {
		ref,
		inView
	};
}
var github_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20role='img'%3e%3cpath%20fill='%23ffffff'%20d='M12%20.297c-6.63%200-12%205.373-12%2012%200%205.303%203.438%209.8%208.205%2011.385.6.113.82-.258.82-.577%200-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422%2018.07%203.633%2017.7%203.633%2017.7c-1.087-.744.084-.729.084-.729%201.205.084%201.838%201.236%201.838%201.236%201.07%201.835%202.809%201.305%203.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93%200-1.31.465-2.38%201.235-3.22-.135-.303-.54-1.523.105-3.176%200%200%201.005-.322%203.3%201.23.96-.267%201.98-.399%203-.405%201.02.006%202.04.138%203%20.405%202.28-1.552%203.285-1.23%203.285-1.23.645%201.653.24%202.873.12%203.176.765.84%201.23%201.91%201.23%203.22%200%204.61-2.805%205.625-5.475%205.92.42.36.81%201.096.81%202.22%200%201.606-.015%202.896-.015%203.286%200%20.315.21.69.825.57C20.565%2022.092%2024%2017.592%2024%2012.297c0-6.627-5.373-12-12-12'/%3e%3c/svg%3e";
var base = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[13px] font-medium tracking-tight transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]";
function MagneticButton({ children, href, onClick, variant = "solid", className = "", external, type = "button", ariaLabel }) {
	const ref = (0, import_react.useRef)(null);
	const onMove = (event) => {
		if (window.matchMedia("(pointer: coarse)").matches) return;
		const node = ref.current;
		if (!node) return;
		const rect = node.getBoundingClientRect();
		const x = event.clientX - (rect.left + rect.width / 2);
		const y = event.clientY - (rect.top + rect.height / 2);
		node.style.transform = `translate(${x * .28}px, ${y * .32}px)`;
	};
	const onLeave = () => {
		if (ref.current) ref.current.style.transform = "translate(0px, 0px)";
	};
	const classes = `${base} ${variant === "solid" ? "bg-fg text-bg hover:bg-bg hover:text-fg border border-fg" : "border border-line bg-transparent text-fg hover:bg-fg hover:text-bg"} ${className}`;
	const handleClick = (event) => {
		if (href?.startsWith("#")) {
			event.preventDefault();
			scrollToSection(href.slice(1));
		}
		onClick?.();
	};
	if (href && !href.startsWith("#")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		ref,
		href,
		className: classes,
		onPointerMove: onMove,
		onPointerLeave: onLeave,
		onClick: handleClick,
		target: external ? "_blank" : void 0,
		rel: external ? "noreferrer" : void 0,
		"aria-label": ariaLabel,
		"data-cursor": "true",
		children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		ref,
		type,
		className: classes,
		onPointerMove: onMove,
		onPointerLeave: onLeave,
		onClick: handleClick,
		"aria-label": ariaLabel,
		"data-cursor": "true",
		children
	});
}
var instagram_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20role='img'%3e%3cdefs%3e%3cradialGradient%20id='ig'%20cx='30%25'%20cy='107%25'%20r='150%25'%3e%3cstop%20offset='0%25'%20stop-color='%23fdf497'/%3e%3cstop%20offset='8%25'%20stop-color='%23fdf497'/%3e%3cstop%20offset='45%25'%20stop-color='%23fd5949'/%3e%3cstop%20offset='60%25'%20stop-color='%23d6249f'/%3e%3cstop%20offset='90%25'%20stop-color='%23285AEB'/%3e%3c/radialGradient%3e%3c/defs%3e%3cpath%20fill='url(%23ig)'%20d='M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228%201.3877-.6652.6677-1.075%201.3368-1.3802%202.127-.2954.7638-.4956%201.6365-.552%202.914-.0564%201.2775-.0689%201.6882-.0626%204.947.0062%203.2586.0206%203.6671.0825%204.9473.061%201.2765.264%202.1482.5635%202.9107.308.7889.72%201.4573%201.388%202.1228.6679.6655%201.3365%201.0743%202.1285%201.38.7632.295%201.6361.4961%202.9134.552%201.2773.056%201.6884.069%204.9462.0627%203.2578-.0062%203.668-.0207%204.9478-.0814%201.28-.0607%202.147-.2652%202.9098-.5633.7889-.3086%201.4578-.72%202.1228-1.3881.665-.6682%201.0745-1.3378%201.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982%201.33%2020.628.9208%2019.8378.6165%2019.074.321%2018.2017.1197%2016.9244.0645%2015.6471.0093%2015.236-.005%2011.977.0014%208.718.0076%208.31.0215%207.0301.0839m.1402%2021.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814%201.3783-.9003.423-.1651%201.0575-.3614%202.227-.4171%201.2655-.06%201.6447-.072%204.848-.079%203.2033-.007%203.5835.005%204.8495.0608%201.169.0508%201.8053.2445%202.228.408.5608.216.96.4754%201.3816.895.4217.4194.6816.8176.9005%201.3787.1653.4217.3617%201.056.4169%202.2263.0602%201.2655.0739%201.645.0796%204.848.0058%203.203-.0055%203.5834-.061%204.848-.051%201.17-.245%201.8055-.408%202.2294-.216.5604-.4763.96-.8954%201.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953%205.5864A1.44%201.44%200%201%200%2018.39%204.144a1.44%201.44%200%200%200-1.437%201.4424M5.8385%2012.012c.0067%203.4032%202.7706%206.1557%206.173%206.1493%203.4026-.0065%206.157-2.7701%206.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156%202.771-6.1496%206.1738M8%2012.0077a4%204%200%201%201%204.008%203.9921A3.9996%203.9996%200%200%201%208%2012.0077'/%3e%3c/svg%3e";
var linkedin_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20role='img'%3e%3cpath%20fill='%230A66C2'%20d='M20.447%2020.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853%200-2.136%201.445-2.136%202.939v5.667H9.351V9h3.414v1.561h.046c.477-.9%201.637-1.85%203.37-1.85%203.601%200%204.267%202.37%204.267%205.455v6.286zM5.337%207.433c-1.144%200-2.063-.926-2.063-2.065%200-1.138.92-2.063%202.063-2.063%201.14%200%202.064.925%202.064%202.063%200%201.139-.925%202.065-2.064%202.065zm1.782%2013.019H3.555V9h3.564v11.452zM22.225%200H1.771C.792%200%200%20.774%200%201.729v20.542C0%2023.227.792%2024%201.771%2024h20.451C23.2%2024%2024%2023.227%2024%2022.271V1.729C24%20.774%2023.2%200%2022.222%200h.003z'/%3e%3c/svg%3e";
var socialLinks = [
	{
		id: "instagram",
		label: "Instagram",
		href: siteConfig.instagram.url
	},
	{
		id: "linkedin",
		label: "LinkedIn",
		href: siteConfig.linkedin.url
	},
	{
		id: "github",
		label: "GitHub",
		href: siteConfig.github.url
	}
];
var logos = {
	instagram: instagram_default,
	linkedin: linkedin_default,
	github: github_default
};
var footerSocialOrder = [
	"github",
	"linkedin",
	"instagram"
];
var ease = [
	.16,
	1,
	.3,
	1
];
var HEART_PATH = "M12 20.6C12 20.6 3.5 15.1 3.5 8.8C3.5 5.8 5.8 3.6 8.5 3.6C10.2 3.6 11.4 4.5 12 5.7C12.6 4.5 13.8 3.6 15.5 3.6C18.2 3.6 20.5 5.8 20.5 8.8C20.5 15.1 12 20.6 12 20.6Z";
function Footer() {
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	const { ref, inView } = useInView({
		once: true,
		threshold: .15
	});
	const reduced = useReducedMotion();
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [pulses, setPulses] = (0, import_react.useState)([]);
	const [hovered, setHovered] = (0, import_react.useState)(false);
	const [spot, setSpot] = (0, import_react.useState)({
		x: 12,
		y: 12
	});
	const heartRef = (0, import_react.useRef)(null);
	const orderedSocials = footerSocialOrder.map((id) => socialLinks.find((link) => link.id === id)).filter((link) => Boolean(link));
	const copyEmail = async () => {
		try {
			if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(siteConfig.email);
			else {
				const input = document.createElement("textarea");
				input.value = siteConfig.email;
				input.setAttribute("readonly", "");
				input.style.position = "fixed";
				input.style.opacity = "0";
				document.body.appendChild(input);
				input.select();
				document.execCommand("copy");
				document.body.removeChild(input);
			}
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2200);
		} catch {}
	};
	const handleHeartMove = (event) => {
		const node = heartRef.current;
		if (!node) return;
		const rect = node.getBoundingClientRect();
		const x = (event.clientX - rect.left) / rect.width * 24;
		const y = (event.clientY - rect.top) / rect.height * 24;
		setSpot({
			x,
			y
		});
	};
	const triggerHeart = () => {
		const id = Date.now() + Math.random();
		setPulses((prev) => [...prev.slice(-4), id]);
		window.setTimeout(() => {
			setPulses((prev) => prev.filter((item) => item !== id));
		}, 950);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		ref,
		className: "relative border-t border-line bg-bg px-5 pb-8 pt-20 md:px-10 md:pb-10 md:pt-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-[90rem]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-4 sm:gap-8 md:gap-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "shrink-0 font-display text-[clamp(2.85rem,10vw,8.6rem)] font-bold leading-[0.88] tracking-[-0.045em] text-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block overflow-hidden pb-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								className: "block",
								initial: reduced ? false : {
									y: "105%",
									opacity: 0
								},
								animate: inView || reduced ? {
									y: "0%",
									opacity: 1
								} : {
									y: "105%",
									opacity: 0
								},
								transition: {
									duration: reduced ? 0 : .85,
									ease
								},
								children: "Let's work"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block overflow-hidden pb-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								className: "block",
								initial: reduced ? false : {
									y: "105%",
									opacity: 0
								},
								animate: inView || reduced ? {
									y: "0%",
									opacity: 1
								} : {
									y: "105%",
									opacity: 0
								},
								transition: {
									duration: reduced ? 0 : .85,
									delay: reduced ? 0 : .1,
									ease
								},
								children: "together"
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: reduced ? false : {
							opacity: 0,
							scale: .85
						},
						animate: inView || reduced ? {
							opacity: 1,
							scale: 1
						} : {
							opacity: 0,
							scale: .85
						},
						transition: {
							duration: reduced ? 0 : .85,
							delay: reduced ? 0 : .2,
							ease
						},
						className: "relative flex shrink-0 items-center justify-center md:flex-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
							ref: heartRef,
							type: "button",
							onClick: triggerHeart,
							onMouseEnter: () => setHovered(true),
							onMouseLeave: () => setHovered(false),
							onMouseMove: handleHeartMove,
							"aria-label": "Send appreciation",
							whileTap: reduced ? void 0 : { scale: .94 },
							transition: {
								type: "spring",
								stiffness: 260,
								damping: 18
							},
							className: "relative flex h-24 w-24 items-center justify-center outline-none sm:h-36 sm:w-36 md:h-60 md:w-60 lg:h-72 lg:w-72 xl:h-80 xl:w-80",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 24 24",
								fill: "none",
								className: "h-full w-full",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
										id: "heart-spot-grad",
										cx: "50%",
										cy: "50%",
										r: "50%",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "0%",
												stopColor: "white",
												stopOpacity: "1"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "55%",
												stopColor: "white",
												stopOpacity: "0.85"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "100%",
												stopColor: "white",
												stopOpacity: "0"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mask", {
										id: "heart-led-mask",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
											x: "-10",
											y: "-10",
											width: "44",
											height: "44",
											fill: "black"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: spot.x,
											cy: spot.y,
											r: "7.5",
											fill: "url(#heart-spot-grad)"
										})]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: HEART_PATH,
										stroke: "rgba(239, 68, 68, 0.22)",
										strokeWidth: 1.1,
										strokeLinecap: "round",
										strokeLinejoin: "round"
									}),
									!reduced ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.g, {
										animate: hovered ? { opacity: 0 } : { opacity: [
											.08,
											.92,
											.1,
											.88,
											.08,
											.1,
											.8,
											.08,
											.08
										] },
										transition: hovered ? { duration: .2 } : {
											duration: 3.6,
											repeat: Infinity,
											times: [
												0,
												.06,
												.11,
												.17,
												.22,
												.55,
												.61,
												.68,
												1
											],
											ease: "linear"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: HEART_PATH,
											stroke: "#ef4444",
											strokeWidth: 1.2,
											strokeLinecap: "round",
											strokeLinejoin: "round"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: HEART_PATH,
											stroke: "#fca5a5",
											strokeWidth: .42,
											strokeLinecap: "round",
											strokeLinejoin: "round"
										})]
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.g, {
										mask: "url(#heart-led-mask)",
										initial: { opacity: 0 },
										animate: { opacity: hovered ? 1 : 0 },
										transition: { duration: reduced ? 0 : .2 },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: HEART_PATH,
											stroke: "#ef4444",
											strokeWidth: 1.35,
											strokeLinecap: "round",
											strokeLinejoin: "round"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: HEART_PATH,
											stroke: "#fecaca",
											strokeWidth: .5,
											strokeLinecap: "round",
											strokeLinejoin: "round"
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: pulses.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.svg, {
								viewBox: "0 0 24 24",
								fill: "none",
								"aria-hidden": "true",
								initial: {
									opacity: .9,
									scale: .96,
									y: 0
								},
								animate: {
									opacity: 0,
									scale: 1.28,
									y: -22
								},
								exit: { opacity: 0 },
								transition: {
									duration: .85,
									ease
								},
								className: "pointer-events-none absolute inset-0 h-full w-full text-[#ef4444]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: HEART_PATH,
									stroke: "currentColor",
									strokeWidth: 1.05,
									strokeLinecap: "round",
									strokeLinejoin: "round"
								})
							}, id)) })]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: reduced ? false : {
						opacity: 0,
						y: 18
					},
					animate: inView || reduced ? {
						opacity: 1,
						y: 0
					} : {
						opacity: 0,
						y: 18
					},
					transition: {
						duration: reduced ? 0 : .7,
						delay: reduced ? 0 : .22,
						ease
					},
					className: "mt-10 md:mt-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
						type: "button",
						onClick: copyEmail,
						"aria-label": copied ? `Copied ${siteConfig.email}` : `Copy email ${siteConfig.email}`,
						whileHover: reduced ? void 0 : {
							y: -2,
							scale: 1.015
						},
						whileTap: reduced ? void 0 : { scale: .985 },
						transition: {
							duration: .25,
							ease
						},
						className: "group inline-flex items-center gap-3.5 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-left transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.07]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs tracking-wide text-fg/90 sm:text-sm",
							children: siteConfig.email
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `inline-flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ${copied ? "bg-emerald-500/20 text-emerald-400" : "text-muted group-hover:scale-110 group-hover:text-fg"}`,
							children: copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								size: 14,
								"aria-hidden": "true"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								size: 14,
								"aria-hidden": "true"
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						role: "status",
						"aria-live": "polite",
						className: `ml-3 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-400 transition-opacity duration-300 ${copied ? "opacity-100" : "opacity-0"}`,
						children: "Copied"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: reduced ? false : {
						opacity: 0,
						y: 14
					},
					animate: inView || reduced ? {
						opacity: 1,
						y: 0
					} : {
						opacity: 0,
						y: 14
					},
					transition: {
						duration: reduced ? 0 : .7,
						delay: reduced ? 0 : .32,
						ease
					},
					className: "mt-16 border-t border-line pt-7 md:mt-24 md:pt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center justify-between gap-6 md:grid md:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "order-3 font-mono text-xs text-muted md:order-1 md:justify-self-start",
								children: [
									"© ",
									year,
									" ",
									siteConfig.name
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "order-1 flex items-center justify-center gap-3 md:order-2 md:justify-self-center",
								children: orderedSocials.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.a, {
									href: link.href,
									target: "_blank",
									rel: "noreferrer",
									"aria-label": link.label,
									whileHover: reduced ? void 0 : {
										y: -2,
										scale: 1.07
									},
									whileTap: reduced ? void 0 : { scale: .95 },
									transition: {
										duration: .2,
										ease
									},
									className: "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] transition-colors duration-300 hover:border-white/40 hover:bg-white/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: logos[link.id],
										alt: "",
										className: "h-4 w-4"
									})
								}, link.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
								type: "button",
								"aria-label": "Back to top",
								onClick: () => scrollToTarget(0),
								whileHover: reduced ? void 0 : { y: -2 },
								whileTap: reduced ? void 0 : { scale: .97 },
								transition: {
									duration: .2,
									ease
								},
								className: "group order-2 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-4 py-2 font-mono text-xs text-fg/90 transition-colors duration-300 hover:border-white/40 hover:bg-white/10 md:order-3 md:justify-self-end",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to top" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {
									size: 13,
									"aria-hidden": "true",
									className: "transition-transform duration-300 group-hover:-translate-y-0.5"
								})]
							})
						]
					})
				})
			]
		})
	});
}
var projects = [
	{
		slug: "srm-portal-helper",
		number: "01",
		title: "SRM Portal Helper",
		category: "Browser Extension",
		year: "2026",
		summary: "A powerful browser extension that enhances the SRM student portal with smart academic tools, automation, and an in-browser machine learning CAPTCHA recognition model.",
		overview: "SRM Portal Helper is a productivity-focused Microsoft Edge extension designed to improve the student portal experience. It provides intelligent academic utilities, including attendance and grade calculators, customizable dark themes, and convenient portal enhancements. One of its core features is a custom CAPTCHA recognition model trained on 50,000 CAPTCHA images, designed to run directly in the browser without relying on external OCR services.",
		features: [
			"Custom CAPTCHA recognition model trained on 50,000 CAPTCHA images and executed directly in the browser.",
			"Smart attendance calculator to track attendance and calculate allowable absences.",
			"Grade target calculator to help students determine the marks needed to achieve their desired grades.",
			"Customizable dark mode with dark and pitch-black themes.",
			"Interactive floating action menu for quick access to extension features.",
			"Individual feature controls and customizable extension settings."
		],
		tech: [
			"JavaScript",
			"HTML",
			"CSS",
			"Machine Learning",
			"ONNX Runtime",
			"Microsoft Edge Extensions API"
		],
		image: "/images/project-01.jpg",
		imageAlt: "SRM Portal Helper browser extension interface displayed in Microsoft Edge",
		width: 1600,
		height: 1100,
		gallery: [{
			src: "/images/project-01.jpg",
			alt: "SRM Portal Helper extension interface",
			width: 1600,
			height: 1100
		}, {
			src: "/images/srm-attendance.jpg",
			alt: "SRM Portal Helper attendance calculator",
			width: 1100,
			height: 1400
		}],
		hero: {
			rotation: 4,
			radius: 18
		},
		frameClass: "h-[58vw] md:h-[440px]",
		spanClass: "md:col-span-7"
	},
	{
		slug: "field-notes",
		number: "02",
		title: "Field Notes",
		category: "Concept",
		year: "Sample",
		summary: "A personal archive interface. Sample only — replace with a real project.",
		overview: "A placeholder for a quiet archive: entries, dates, and a way to move through them without noise. Replace the story with yours.",
		features: [
			"Sample feature — how the archive is organized.",
			"Sample feature — how an entry opens.",
			"Sample feature — what you left out on purpose."
		],
		tech: ["React", "TypeScript"],
		image: "/images/spill.png",
		imageAlt: "Sample photograph of a concrete building",
		width: 1e3,
		height: 1400,
		gallery: [{
			src: "/images/spill.png",
			alt: "Sample concrete architecture",
			width: 1e3,
			height: 1400
		}, {
			src: "/images/scrap-paper.jpg",
			alt: "Sample photograph of paper on a desk",
			width: 1100,
			height: 1400
		}],
		hero: {
			rotation: -6,
			radius: 16
		},
		frameClass: "h-[78vw] md:h-[520px]",
		spanClass: "md:col-span-5"
	},
	{
		slug: "signal-room",
		number: "03",
		title: "Signal Room",
		category: "Concept",
		year: "Sample",
		summary: "A calm dashboard concept. Sample only — replace with a real project.",
		overview: "A placeholder for a tool that shows a few signals clearly instead of every chart at once. Describe the real product when you have one.",
		features: [
			"Sample feature — the primary view.",
			"Sample feature — how filters behave.",
			"Sample feature — an empty state you designed."
		],
		tech: ["TypeScript", "Node.js"],
		image: "/images/project-02.jpg",
		imageAlt: "Sample photograph of a laptop on a wooden desk",
		width: 1600,
		height: 1100,
		gallery: [{
			src: "/images/project-02.jpg",
			alt: "Sample desk photograph",
			width: 1600,
			height: 1100
		}, {
			src: "/images/scrap-desk.jpg",
			alt: "Sample workspace photograph",
			width: 1200,
			height: 1500
		}],
		hero: {
			rotation: 3,
			radius: 20
		},
		frameClass: "h-[52vw] md:h-[360px]",
		spanClass: "md:col-span-5"
	},
	{
		slug: "paperweight",
		number: "04",
		title: "Paperweight",
		category: "Study",
		year: "Sample",
		summary: "A typography study. Sample only — replace with a real project.",
		overview: "A placeholder study about type size, measure, and contrast on a near-black page. Replace it with work you want to show.",
		features: ["Sample feature — the type ramp.", "Sample feature — how captions are handled."],
		tech: ["CSS", "HTML"],
		image: "/images/project-05.jpg",
		imageAlt: "Sample still-life photograph of a camera",
		width: 1400,
		height: 1400,
		gallery: [{
			src: "/images/project-05.jpg",
			alt: "Sample camera still life",
			width: 1400,
			height: 1400
		}, {
			src: "/images/scrap-objects.jpg",
			alt: "Sample object photograph",
			width: 1200,
			height: 1400
		}],
		frameClass: "h-[56vw] md:h-[400px]",
		spanClass: "md:col-span-7"
	},
	{
		slug: "after-hours",
		number: "05",
		title: "After Hours",
		category: "Study",
		year: "Sample",
		summary: "A night-mode interface study. Sample only — replace with a real project.",
		overview: "A placeholder about designing for dark screens: contrast, borders, and where white is allowed to shout. Not a shipped product.",
		features: ["Sample feature — color decisions.", "Sample feature — focus states."],
		tech: ["React", "Tailwind CSS"],
		image: "/images/project-04.jpg",
		imageAlt: "Sample night city photograph",
		width: 1600,
		height: 1100,
		gallery: [{
			src: "/images/project-04.jpg",
			alt: "Sample night city",
			width: 1600,
			height: 1100
		}, {
			src: "/images/scrap-night.jpg",
			alt: "Sample night photograph",
			width: 1200,
			height: 1500
		}],
		frameClass: "h-[64vw] md:h-[420px]",
		spanClass: "md:col-span-4"
	},
	{
		slug: "common-room",
		number: "06",
		title: "Common Room",
		category: "Concept",
		year: "Sample",
		summary: "A community page concept. Sample only — replace with a real project.",
		overview: "A placeholder for a shared space online: a name, a few rooms, and a way to know who is around. Replace with something you built.",
		features: ["Sample feature — how a room is represented.", "Sample feature — what a new person sees first."],
		tech: ["JavaScript", "Firebase"],
		image: "/images/project-06.jpg",
		imageAlt: "Sample photograph of a campus building exterior",
		width: 1400,
		height: 1e3,
		gallery: [{
			src: "/images/project-06.jpg",
			alt: "Sample campus exterior",
			width: 1400,
			height: 1e3
		}, {
			src: "/images/scrap-friends.jpg",
			alt: "Sample photograph of people from behind",
			width: 1400,
			height: 1e3
		}],
		frameClass: "h-[52vw] md:h-[380px]",
		spanClass: "md:col-span-8"
	}
];
function getProject(slug) {
	return projects.find((project) => project.slug === slug);
}
function getFeaturedProjects() {
	return projects.filter((project) => project.hero);
}
//#endregion
export { github_default as a, projects as c, getProject as i, useInView as l, MagneticButton as n, instagram_default as o, getFeaturedProjects as r, linkedin_default as s, Footer as t };
