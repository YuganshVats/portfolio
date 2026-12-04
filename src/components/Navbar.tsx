import { useEffect, useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { AtSign, FileText, FolderKanban, House, Layers, Menu, UserRound, X } from "lucide-react";
import { scrollToSection, useLenisReady } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { siteConfig } from "@/config/siteConfig";

const items = [
  { id: "home", label: "Home", icon: House },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "about", label: "About", icon: UserRound },
  { id: "skills", label: "Skills", icon: Layers },
  { id: "connect", label: "Connect", icon: AtSign },
] as const;

export function Navbar() {
  const ready = useLenisReady();
  const reduced = useReducedMotion();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const navigate = useNavigate();
  const [active, setActive] = useState<(typeof items)[number]["id"]>("home");
  const [hover, setHover] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [box, setBox] = useState({ left: 0, width: 0 });

  useEffect(() => {
    if (!ready) return;
    let kill = () => {};
    let unsubscribe = () => {};
    let cancelled = false;

    void (async () => {
      const { getLenis } = await import("@/hooks/useLenis");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const { default: gsap } = await import("gsap");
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
      const triggers = items
        .map((item) => {
          const id = item.id === "home" ? "hero" : item.id;
          const element = document.getElementById(id);
          if (!element) return null;
          return ScrollTrigger.create({
            trigger: element,
            start: "top center",
            end: "bottom center",
            onToggle: (self) => {
              if (self.isActive) setActive(item.id);
            },
          });
        })
        .filter(Boolean);
      kill = () => triggers.forEach((trigger) => trigger?.kill());
    })();

    return () => {
      cancelled = true;
      kill();
      unsubscribe();
    };
  }, [pathname, ready]);

  useEffect(() => {
    const id = hover ?? (pathname === "/" ? active : null);
    const node = id ? document.querySelector<HTMLElement>(`[data-nav="${id}"]`) : null;
    const track = document.querySelector<HTMLElement>("[data-nav-track]");
    if (!node || !track) return;
    const parent = track.getBoundingClientRect();
    const rect = node.getBoundingClientRect();
    setBox({ left: rect.left - parent.left, width: rect.width });
  }, [active, hover, pathname, open]);

  const go = (id: (typeof items)[number]["id"]) => {
    setOpen(false);
    if (pathname !== "/") {
      void navigate({ to: "/", hash: id === "home" ? "" : id });
      return;
    }
    scrollToSection(id);
  };

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[65] h-px bg-line">
        <ScrollLine />
      </div>
      <header
        className={`fixed left-1/2 top-4 z-50 w-fit max-w-[calc(100%-1.5rem)] -translate-x-1/2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hidden && !open ? "-translate-y-[140%]" : "translate-y-0"
        }`}
      >
        <nav
          aria-label="Primary"
          className="flex items-center gap-2.5 rounded-full border border-white/15 bg-black/60 px-3.5 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          <Link
            to="/"
            aria-label={`${siteConfig.name}, home`}
            className="flex items-center gap-3 pl-0.5 pr-1.5"
            onClick={(event) => {
              if (pathname === "/") {
                event.preventDefault();
                scrollToSection("home");
              }
            }}
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-fg font-display text-xs font-bold tracking-tight text-bg">
              {siteConfig.shortName}
            </span>
            <span className="whitespace-nowrap font-display text-sm font-medium tracking-tight text-fg">
              {siteConfig.name}
            </span>
          </Link>

          <span className="hidden h-5 w-px bg-white/15 md:block" />

          <div
            data-nav-track
            className="relative hidden items-center gap-1 md:flex"
            onMouseLeave={() => setHover(null)}
          >
            <span
              aria-hidden="true"
              className="absolute top-0 h-full rounded-full bg-white/15 transition-[left,width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ left: box.left, width: box.width }}
            />
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === "/" && active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-nav={item.id}
                  aria-current={isActive ? "true" : undefined}
                  aria-label={item.label}
                  title={item.label}
                  onMouseEnter={() => setHover(item.id)}
                  onFocus={() => setHover(item.id)}
                  onClick={() => go(item.id)}
                  className={`relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                    isActive ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <span className="hidden h-5 w-px bg-white/15 md:block" />

          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Resume"
            title="View Resume"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/15 hover:text-fg max-md:hidden"
          >
            <FileText size={17} strokeWidth={1.75} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: reduced ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 min-w-[210px] origin-top rounded-3xl border border-line bg-bg/95 p-2 shadow-[0_18px_45px_rgba(0,0,0,0.55)] backdrop-blur-xl md:hidden"
            >
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-left text-sm transition-colors hover:bg-white/5"
                  onClick={() => go(item.id)}
                >
                  <item.icon size={15} aria-hidden="true" />
                  {item.label}
                </button>
              ))}
              <div className="my-1.5 h-px bg-white/10" />
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="View Resume"
                onClick={() => setOpen(false)}
                className="flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-left text-sm text-fg transition-colors hover:bg-white/5"
              >
                <FileText size={15} aria-hidden="true" />
                View Resume
              </a>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}

function ScrollLine() {
  const ready = useLenisReady();
  const bar = useState<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!ready || !bar[0]) return;
    const node = bar[0];
    let unsubscribe = () => {};
    void import("@/hooks/useLenis").then(({ getLenis }) => {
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

  return (
    <span
      ref={(node) => {
        if (node !== bar[0]) bar[1](node);
      }}
      className="pointer-events-auto block h-full origin-left scale-x-0 bg-fg"
    />
  );
}
