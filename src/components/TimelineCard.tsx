import { GraduationCap, Landmark, School } from "lucide-react";
import type { TimelineItem } from "@/data/education";

const icons = {
  school: School,
  college: GraduationCap,
  internship: Landmark,
};

export function TimelineCard({ item }: { item: TimelineItem }) {
  const Icon = icons[item.icon];

  return (
    <article
      data-timeline-card={item.id}
      tabIndex={0}
      className="group relative overflow-hidden rounded-3xl border border-line bg-card p-6 outline-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-pin/50 hover:shadow-[0_14px_44px_rgba(47,111,237,0.18)] focus-visible:-translate-y-1.5 focus-visible:border-pin/50 focus-visible:shadow-[0_14px_44px_rgba(47,111,237,0.18)] md:p-7"
    >
      {/* Accent gradient fill on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-pin/20 via-pin-warm/10 to-transparent opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-focus-visible:opacity-100"
      />
      <div className="relative z-10 text-fg/85 transition-colors duration-300 group-hover:text-fg group-focus-visible:text-fg">
        <div className="flex items-start justify-between gap-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors duration-300 group-hover:text-fg/90">
            {item.label}
          </p>
          {item.logo ? (
            <img
              src={item.logo}
              alt={`${item.institution} logo`}
              className="h-14 w-14 shrink-0 object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 sm:h-16 sm:w-16"
              loading="lazy"
            />
          ) : (
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center text-fg/80 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:text-fg">
              <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
            </span>
          )}
        </div>
        <h3 className="mt-6 font-display text-2xl tracking-tight text-fg">{item.institution}</h3>
        <p className="mt-1 text-sm text-fg/80 transition-colors duration-300 group-hover:text-fg">{item.role}</p>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors duration-300 group-hover:text-fg/85">
          {item.duration}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-fg/90">
          {item.description}
        </p>
      </div>
    </article>
  );
}
