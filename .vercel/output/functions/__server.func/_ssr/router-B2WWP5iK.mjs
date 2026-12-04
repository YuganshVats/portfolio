import { i as __toESM } from "../_runtime.mjs";
import { C as require_jsx_runtime, S as useRouter, Y as require_react, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, x as useNavigate, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as Menu, d as House, h as FileText, l as Layers, m as FolderKanban, n as UserRound, r as TriangleAlert, t as X, x as AtSign } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { i as AnimatePresence } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-B2WWP5iK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var LenisReadyContext = (0, import_react.createContext)(false);
var instance = null;
function setLenisInstance(next) {
	instance = next;
}
function getLenis() {
	return instance;
}
function useLenisReady() {
	return (0, import_react.useContext)(LenisReadyContext);
}
function scrollToTarget(target, offset = 0) {
	const lenis = getLenis();
	if (lenis) {
		lenis.scrollTo(target, {
			offset,
			duration: 1.15
		});
		return;
	}
	if (typeof target === "string") document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
	else if (typeof target === "number") window.scrollTo({
		top: target,
		behavior: "smooth"
	});
	else target.scrollIntoView({ behavior: "smooth" });
}
function scrollToSection(id) {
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
			scrollToTarget(stage.offsetTop + hero.offsetHeight * .92);
			return;
		}
	}
	const node = document.getElementById(id);
	if (node) scrollToTarget(node, -12);
}
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
function CustomCursor() {
	const dot = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
		const node = dot.current;
		if (!fine || !node) return;
		document.documentElement.classList.add("has-cursor");
		const move = (event) => {
			node.style.left = `${event.clientX}px`;
			node.style.top = `${event.clientY}px`;
		};
		const over = (event) => {
			const hot = event.target?.closest("a, button, input, [data-cursor], summary, label");
			node.classList.toggle("is-hot", Boolean(hot));
		};
		window.addEventListener("pointermove", move);
		document.addEventListener("pointerover", over);
		return () => {
			document.documentElement.classList.remove("has-cursor");
			window.removeEventListener("pointermove", move);
			document.removeEventListener("pointerover", over);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: dot,
		"aria-hidden": "true",
		className: "pointer-events-none fixed left-0 top-0 z-[70] hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg mix-blend-difference transition-[width,height,background-color,border-color] duration-200 [.is-hot]:h-11 [.is-hot]:w-11 [.is-hot]:border [.is-hot]:border-fg [.is-hot]:bg-transparent md:block"
	});
}
function useReducedMotion() {
	const [reduced, setReduced] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const query = window.matchMedia("(prefers-reduced-motion: reduce)");
		const update = () => setReduced(query.matches);
		update();
		query.addEventListener("change", update);
		return () => query.removeEventListener("change", update);
	}, []);
	return reduced;
}
var siteConfig = {
	name: "Yugansh Vats",
	shortName: "YV",
	location: "Jhansi, India",
	email: "yuagnshvats@gmail.com",
	tagline: "I design, develop & build digital experiences that make ideas come alive.",
	bio: "I'm a developer, creative thinker, and technology enthusiast who loves turning ideas into meaningful digital experiences.",
	about: "I like the stretch between an idea and the thing someone can actually use — the type, the timing, and the small decisions that make an interface feel considered.",
	interests: [
		"Interfaces",
		"Creative coding",
		"Typography",
		"Systems",
		"Making"
	],
	instagram: {
		username: "yuganshvats",
		url: "https://instagram.com/yuganshvats"
	},
	linkedin: {
		name: "Yugansh Vats",
		url: "https://www.linkedin.com/in/yuganshvats",
		intro: "Building connections, sharing ideas, learning from people, and growing together."
	},
	github: {
		username: "yuganshvats",
		url: "https://github.com/yuganshvats"
	},
	/**
	* PLACEHOLDER AUDIO
	* These two files are original tones generated for this page (not commercial songs).
	* Drop your own royalty-free file into /public/audio and point `src` at it.
	* Never upload copyrighted music you do not have rights to.
	*/
	tracks: [{
		id: "soft-static",
		title: "Soft Static",
		artist: "Original tone",
		cover: "/images/album-01.jpg",
		src: "/audio/soft-static.wav"
	}, {
		id: "night-window",
		title: "Night Window",
		artist: "Original tone",
		cover: "/images/album-02.jpg",
		src: "/audio/night-window.wav"
	}],
	profileImage: "/images/profile.jpg",
	resumeUrl: "/resume.pdf",
	intro: {
		oncePerSession: false,
		storageKey: "yv-intro-seen"
	}
};
var items = [
	{
		id: "home",
		label: "Home",
		icon: House
	},
	{
		id: "projects",
		label: "Projects",
		icon: FolderKanban
	},
	{
		id: "about",
		label: "About",
		icon: UserRound
	},
	{
		id: "skills",
		label: "Skills",
		icon: Layers
	},
	{
		id: "connect",
		label: "Connect",
		icon: AtSign
	}
];
function Navbar() {
	const ready = useLenisReady();
	const reduced = useReducedMotion();
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const navigate = useNavigate();
	const [active, setActive] = (0, import_react.useState)("home");
	const [hover, setHover] = (0, import_react.useState)(null);
	const [hidden, setHidden] = (0, import_react.useState)(false);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [box, setBox] = (0, import_react.useState)({
		left: 0,
		width: 0
	});
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		let kill = () => {};
		let unsubscribe = () => {};
		let cancelled = false;
		(async () => {
			const { getLenis } = await import("./useLenis-BZeiPK7z.mjs");
			const { ScrollTrigger } = await import("../_libs/gsap.mjs").then((n) => n.n);
			const { default: gsap } = await import("../_libs/gsap.mjs").then((n) => n.i);
			if (cancelled) return;
			gsap.registerPlugin(ScrollTrigger);
			const lenis = getLenis();
			if (lenis) {
				const onScroll = () => {
					if (lenis.animatedScroll < 24) setHidden(false);
					else setHidden(lenis.direction === 1);
				};
				unsubscribe = lenis.on("scroll", onScroll);
			}
			if (pathname !== "/") return;
			const triggers = items.map((item) => {
				const id = item.id === "home" ? "hero" : item.id;
				const element = document.getElementById(id);
				if (!element) return null;
				return ScrollTrigger.create({
					trigger: element,
					start: "top center",
					end: "bottom center",
					onToggle: (self) => {
						if (self.isActive) setActive(item.id);
					}
				});
			}).filter(Boolean);
			kill = () => triggers.forEach((trigger) => trigger?.kill());
		})();
		return () => {
			cancelled = true;
			kill();
			unsubscribe();
		};
	}, [pathname, ready]);
	(0, import_react.useEffect)(() => {
		const id = hover ?? (pathname === "/" ? active : null);
		const node = id ? document.querySelector(`[data-nav="${id}"]`) : null;
		const track = document.querySelector("[data-nav-track]");
		if (!node || !track) return;
		const parent = track.getBoundingClientRect();
		const rect = node.getBoundingClientRect();
		setBox({
			left: rect.left - parent.left,
			width: rect.width
		});
	}, [
		active,
		hover,
		pathname,
		open
	]);
	const go = (id) => {
		setOpen(false);
		if (pathname !== "/") {
			navigate({
				to: "/",
				hash: id === "home" ? "" : id
			});
			return;
		}
		scrollToSection(id);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none fixed inset-x-0 top-0 z-[65] h-px bg-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollLine, {})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: `fixed left-1/2 top-4 z-50 w-fit max-w-[calc(100%-1.5rem)] -translate-x-1/2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${hidden && !open ? "-translate-y-[140%]" : "translate-y-0"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			"aria-label": "Primary",
			className: "flex items-center gap-2.5 rounded-full border border-white/15 bg-black/60 px-3.5 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					"aria-label": `${siteConfig.name}, home`,
					className: "flex items-center gap-3 pl-0.5 pr-1.5",
					onClick: (event) => {
						if (pathname === "/") {
							event.preventDefault();
							scrollToSection("home");
						}
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-fg font-display text-xs font-bold tracking-tight text-bg",
						children: siteConfig.shortName
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "whitespace-nowrap font-display text-sm font-medium tracking-tight text-fg",
						children: siteConfig.name
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden h-5 w-px bg-white/15 md:block" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-nav-track": true,
					className: "relative hidden items-center gap-1 md:flex",
					onMouseLeave: () => setHover(null),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "absolute top-0 h-full rounded-full bg-white/15 transition-[left,width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
						style: {
							left: box.left,
							width: box.width
						}
					}), items.map((item) => {
						const Icon = item.icon;
						const isActive = pathname === "/" && active === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"data-nav": item.id,
							"aria-current": isActive ? "true" : void 0,
							"aria-label": item.label,
							title: item.label,
							onMouseEnter: () => setHover(item.id),
							onFocus: () => setHover(item.id),
							onClick: () => go(item.id),
							className: `relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors ${isActive ? "text-fg" : "text-muted hover:text-fg"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								size: 17,
								strokeWidth: 1.75,
								"aria-hidden": "true"
							})
						}, item.id);
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden h-5 w-px bg-white/15 md:block" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: siteConfig.resumeUrl,
					target: "_blank",
					rel: "noopener noreferrer",
					"aria-label": "View Resume",
					title: "View Resume",
					className: "inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/15 hover:text-fg max-md:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
						size: 17,
						strokeWidth: 1.75,
						"aria-hidden": "true"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full md:hidden",
					"aria-expanded": open,
					"aria-label": open ? "Close menu" : "Open menu",
					onClick: () => setOpen((value) => !value),
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 16 })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: reduced ? { opacity: 1 } : {
				opacity: 0,
				y: -10,
				scale: .96
			},
			animate: {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: reduced ? { opacity: 0 } : {
				opacity: 0,
				y: -10,
				scale: .96
			},
			transition: {
				duration: reduced ? 0 : .28,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "mt-2 min-w-[210px] origin-top rounded-3xl border border-line bg-bg/95 p-2 shadow-[0_18px_45px_rgba(0,0,0,0.55)] backdrop-blur-xl md:hidden",
			children: [
				items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-left text-sm transition-colors hover:bg-white/5",
					onClick: () => go(item.id),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
						size: 15,
						"aria-hidden": "true"
					}), item.label]
				}, item.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-1.5 h-px bg-white/10" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: siteConfig.resumeUrl,
					target: "_blank",
					rel: "noopener noreferrer",
					title: "View Resume",
					onClick: () => setOpen(false),
					className: "flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-left text-sm text-fg transition-colors hover:bg-white/5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
						size: 15,
						"aria-hidden": "true"
					}), "View Resume"]
				})
			]
		}) : null })]
	})] });
}
function ScrollLine() {
	const ready = useLenisReady();
	const bar = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!ready || !bar[0]) return;
		const node = bar[0];
		let unsubscribe = () => {};
		import("./useLenis-BZeiPK7z.mjs").then(({ getLenis }) => {
			const lenis = getLenis();
			if (!lenis) return;
			const onScroll = () => {
				node.style.transform = `scaleX(${lenis.progress})`;
			};
			unsubscribe = lenis.on("scroll", onScroll);
			onScroll();
		});
		return () => unsubscribe();
	}, [bar, ready]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		ref: (node) => {
			if (node !== bar[0]) bar[1](node);
		},
		className: "pointer-events-auto block h-full origin-left scale-x-0 bg-fg"
	});
}
function SmoothScroll({ children }) {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let cleanup = () => {};
		let cancelled = false;
		(async () => {
			const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
				import("../_libs/lenis.mjs").then((n) => n.t),
				import("../_libs/gsap.mjs").then((n) => n.i),
				import("../_libs/gsap.mjs").then((n) => n.n)
			]);
			if (cancelled) return;
			gsap.registerPlugin(ScrollTrigger);
			const lenis = new Lenis({
				lerp: .085,
				smoothWheel: true,
				syncTouch: false
			});
			setLenisInstance(lenis);
			lenis.on("scroll", ScrollTrigger.update);
			if (document.documentElement.dataset.intro === "1") lenis.stop();
			const tick = (time) => {
				lenis.raf(time * 1e3);
			};
			gsap.ticker.add(tick);
			gsap.ticker.lagSmoothing(0);
			setReady(true);
			cleanup = () => {
				gsap.ticker.remove(tick);
				lenis.destroy();
				setLenisInstance(null);
				setReady(false);
			};
		})();
		return () => {
			cancelled = true;
			cleanup();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LenisReadyContext.Provider, {
		value: ready,
		children
	});
}
function App() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SmoothScroll, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grain",
			"aria-hidden": "true"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomCursor, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	] });
}
var styles_default = "/assets/styles-CTtw319V.css";
var Route$2 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Yugansh Vats" },
			{
				name: "description",
				content: "Portfolio of Yugansh Vats — developer, creative thinker, and technology enthusiast."
			},
			{
				name: "theme-color",
				content: "#050505"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$1 = () => import("./routes-Bo_xrK_k.mjs");
var Route$1 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("../_slug-CDPaytUU.mjs");
var Route = createFileRoute("/projects/$slug")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var rootRouteChildren = {
	IndexRoute: Route$1.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$2
	}),
	ProjectsSlugRoute: Route.update({
		id: "/projects/$slug",
		path: "/projects/$slug",
		getParentRoute: () => Route$2
	})
};
var routeTree = Route$2._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent,
		scrollRestoration: true
	});
}
//#endregion
export { scrollToTarget as c, useReducedMotion as i, Route as n, getLenis as o, siteConfig as r, scrollToSection as s, router_exports as t, useLenisReady as u };
