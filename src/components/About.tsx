import { motion } from "motion/react";
import { siteConfig } from "@/config/siteConfig";
import { timeline } from "@/data/education";
import { TimelineCard } from "@/components/TimelineCard";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ease = [0.16, 1, 0.3, 1] as const;

export function About() {
  const { ref: introRef, inView } = useInView<HTMLDivElement>({ once: true, threshold: 0.16 });
  const reduced = useReducedMotion();
  const visible = inView || reduced;

  return (
    <section id="about" className="relative px-5 py-24 md:px-10 md:py-32">
      <div ref={introRef} className="grid items-end gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative mx-auto w-full max-w-sm lg:mx-0">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 28, rotate: -9, scale: 0.96 }}
            animate={visible ? { opacity: 1, y: 0, rotate: -6, scale: 1 } : { opacity: 0, y: 28, rotate: -9, scale: 0.96 }}
            whileHover={reduced ? undefined : { scale: 1.02, rotate: -3 }}
            transition={{ duration: reduced ? 0 : 0.85, ease }}
            className="relative rounded-[28px] border border-line bg-card p-3 transition-colors duration-300 hover:border-white/25"
          >
            <img
              src={siteConfig.profileImage}
              alt="Sample photograph. Replace with your portrait."
              width={900}
              height={1200}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[22px] object-cover"
            />
            <motion.span
              aria-hidden="true"
              initial={reduced ? false : { opacity: 0, scale: 0.6 }}
              animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
              transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.25, ease }}
              className="absolute -right-3 -top-3 text-pin-warm"
            >
              <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="8" r="4.2" />
                <path d="M12 12.2 13.2 22 12 19.4 10.8 22Z" />
              </svg>
            </motion.span>
          </motion.div>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : 0.28, ease }}
            className="mt-8 font-script text-4xl text-fg/90"
          >
            a little context
          </motion.p>
        </div>

        <div>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : 0.05, ease }}
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
          >
            02 / About
          </motion.p>

          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0.12, ease }}
            className="mt-3 font-display text-section font-medium leading-[0.9] tracking-[-0.045em]"
          >
            A LITTLE
            <br />
            <span className="text-fg/90">ABOUT ME.</span>
          </motion.h2>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : 0.22, ease }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            {siteConfig.bio}
          </motion.p>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : 0.32, ease }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-muted"
          >
            {siteConfig.about}
          </motion.p>

          <motion.ul
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : 0.4, ease }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {siteConfig.interests.map((interest) => (
              <li
                key={interest}
                className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:text-fg"
              >
                {interest}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Alternating Wavy Timeline — connected to Skills heading via AboutToSkillsWave */}
      <div
        data-about-timeline
        className="relative mx-auto mt-20 max-w-5xl pl-9 md:mt-28 md:pl-0"
      >
        <div className="flex flex-col gap-12 md:gap-20">
          {timeline.map((item) => {
            const isRight = item.side === "right";
            return (
              <div
                key={item.id}
                className={`relative w-full md:w-[44%] ${
                  isRight ? "md:ml-auto" : "md:mr-auto"
                }`}
              >
                <TimelineCard item={item} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
