import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { About } from "@/components/About";
import { AboutToSkillsWave } from "@/components/AboutToSkillsWave";
import { ConnectStage } from "@/components/ConnectStage";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { IntroAnimation } from "@/components/IntroAnimation";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Skills } from "@/components/Skills";
import { useLenisReady, scrollToSection } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Home() {
  const ready = useLenisReady();
  const reduced = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const heroCopy = useRef<HTMLDivElement>(null);
  const projects = useRef<HTMLElement>(null);
  const heroSlots = useRef<(HTMLElement | null)[]>([]);
  const projectSlots = useRef<(HTMLDivElement | null)[]>([]);
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const metas = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!ready || !stage.current || !inner.current || !hero.current || !projects.current) return;
    const stageEl = stage.current;
    const innerEl = inner.current;
    const heroEl = hero.current;
    const projectsEl = projects.current;
    let cleanup = () => {};
    let cancelled = false;

    void import("@/animations/heroTransition").then(({ setupHeroTransition }) => {
      if (cancelled) return;
      const imgs = images.current.filter((img): img is HTMLImageElement => Boolean(img));
      const slots = heroSlots.current.filter((slot): slot is HTMLElement => Boolean(slot));
      const cards = projectSlots.current.filter((slot): slot is HTMLDivElement => Boolean(slot));
      const metaNodes = metas.current.filter((node): node is HTMLElement => Boolean(node));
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
          metas: metaNodes,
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
        metas: metaNodes,
      });
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [ready, reduced]);

  useEffect(() => {
    if (!ready) return;
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const timer = window.setTimeout(() => scrollToSection(hash), 350);
    return () => window.clearTimeout(timer);
  }, [ready]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <IntroAnimation />
      <main>
        <div id="work-stage" ref={stage} className="hero-stage">
          <div ref={inner}>
            <Hero
              heroRef={(element) => {
                hero.current = element;
              }}
              copyRef={(element) => {
                heroCopy.current = element;
              }}
              setHeroSlot={(index, element) => {
                heroSlots.current[index] = element;
              }}
              setImage={(index, element) => {
                images.current[index] = element;
              }}
            />
            <ProjectGallery
              sectionRef={(element) => {
                projects.current = element;
              }}
              setProjectSlot={(index, element) => {
                projectSlots.current[index] = element;
              }}
              setMeta={(index, element) => {
                metas.current[index] = element;
              }}
            />
          </div>
        </div>
        <AboutToSkillsWave>
          <About />
          <Skills />
        </AboutToSkillsWave>
        <section id="connect" className="border-t border-line">
          <div className="px-5 pb-4 pt-20 md:px-10 md:pt-28">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">04 / Connect</p>
            <h2 className="mt-3 font-display text-section font-medium leading-[0.9] tracking-[-0.045em]">
              LET'S CONNECT
            </h2>
          </div>
          <ConnectStage />
        </section>
      </main>
      <Footer />
    </motion.div>
  );
}
