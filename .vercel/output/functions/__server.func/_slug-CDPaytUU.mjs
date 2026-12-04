import { i as __toESM } from "./_runtime.mjs";
import { C as require_jsx_runtime, S as useRouter, Y as require_react, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { C as ArrowUpRight, w as ArrowLeft } from "./_libs/lucide-react.mjs";
import { t as motion } from "./_libs/motion.mjs";
import { i as useReducedMotion, n as Route, o as getLenis } from "./_ssr/router-B2WWP5iK.mjs";
import { c as projects, i as getProject, n as MagneticButton, t as Footer } from "./_ssr/projects-D17CyWSk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-CDPaytUU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProjectDetails({ slug }) {
	const project = getProject(slug);
	const router = useRouter();
	const reduced = useReducedMotion();
	(0, import_react.useEffect)(() => {
		getLenis()?.scrollTo(0, { immediate: true });
	}, [slug]);
	if (!project) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-start justify-center px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-xs uppercase tracking-[0.18em] text-muted",
				children: "Missing project"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-4xl",
				children: "That page is not in the list."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-6 rounded-full border border-line px-4 py-2 text-sm",
				children: "Back home"
			})
		]
	});
	const index = projects.findIndex((item) => item.slug === project.slug);
	const next = projects[(index + 1) % projects.length];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: {
			opacity: 0,
			y: reduced ? 0 : 16
		},
		animate: {
			opacity: 1,
			y: 0
		},
		transition: {
			duration: reduced ? 0 : .55,
			ease: [
				.16,
				1,
				.3,
				1
			]
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "px-5 pb-20 pt-28 md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						if (window.history.length > 1) router.history.back();
						else router.navigate({
							to: "/",
							hash: "projects"
						});
					},
					className: "inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:bg-fg hover:text-bg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
						size: 16,
						"aria-hidden": "true"
					}), "Back"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-muted",
					children: [
						project.number,
						" / ",
						project.category,
						" / ",
						project.year
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 max-w-5xl font-display text-section font-medium leading-[0.9] tracking-[-0.045em]",
					children: project.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-2xl text-base text-muted",
					children: project.summary
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: project.image,
					alt: project.imageAlt,
					width: project.width,
					height: project.height,
					className: "mt-10 max-h-[78vh] w-full rounded-[28px] border border-line object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-12 grid gap-10 md:grid-cols-[1.3fr_0.7fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-mono text-[11px] uppercase tracking-[0.18em] text-muted",
						children: "Overview"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-base leading-relaxed",
						children: project.overview
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-mono text-[11px] uppercase tracking-[0.18em] text-muted",
						children: "Features"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-3 text-sm text-muted",
						children: project.features.map((feature) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "border-t border-line pt-3",
							children: feature
						}, feature))
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-12 font-mono text-[11px] uppercase tracking-[0.18em] text-muted",
					children: "Tech stack"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-wrap gap-2",
					children: project.tech.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "rounded-full border border-line px-3 py-1 font-mono text-[11px]",
						children: item
					}, item))
				}),
				(project.github || project.live) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap gap-3",
					children: [project.github ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MagneticButton, {
						href: project.github,
						external: true,
						children: ["GitHub ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
					}) : null, project.live ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MagneticButton, {
						href: project.live,
						external: true,
						variant: "outline",
						children: ["Live Demo ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-14 font-mono text-[11px] uppercase tracking-[0.18em] text-muted",
					children: "Gallery"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-4 md:grid-cols-2",
					children: project.gallery.map((shot) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: shot.src,
						alt: shot.alt,
						width: shot.width,
						height: shot.height,
						loading: "lazy",
						className: "w-full rounded-3xl border border-line object-cover"
					}, shot.src + shot.alt))
				}),
				next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/projects/$slug",
					params: { slug: next.slug },
					className: "mt-16 flex items-end justify-between border-t border-line pt-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[11px] uppercase tracking-[0.18em] text-muted",
						children: "Next project"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-display text-3xl tracking-tight md:text-5xl",
						children: next.title
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { "aria-hidden": "true" })]
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})]
	});
}
function ProjectPage() {
	const { slug } = Route.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectDetails, { slug });
}
//#endregion
export { ProjectPage as component };
