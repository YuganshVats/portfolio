import { useState } from "react";
import type { Skill } from "@/data/skills";

function readable(hex: string) {
  const value = Number.parseInt(hex, 16);
  if (Number.isNaN(value)) return "FFFFFF";
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 28 ? "F4F4F5" : hex;
}

type Props = {
  skill: Skill;
  colored: boolean;
};

export function SkillCard({ skill, colored }: Props) {
  const [hover, setHover] = useState(false);
  const showColor = colored || hover;
  const brandHex = `#${readable(skill.hex)}`;
  const fill = showColor ? brandHex : "currentColor";

  return (
    <article
      data-skill-card
      data-skill-id={skill.id}
      data-color={brandHex}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      tabIndex={0}
      className="group relative flex h-[132px] w-[150px] shrink-0 flex-col justify-between rounded-2xl border border-line bg-card p-4 text-fg outline-none transition-[border-color,background-color,box-shadow] duration-300 hover:border-white/30 hover:bg-bg-2 sm:h-[164px] sm:w-[192px] sm:p-5 md:h-[172px] md:w-[210px] md:p-6"
      style={
        colored
          ? {
              borderColor: `${brandHex}40`,
              boxShadow: `0 0 28px ${brandHex}14`,
            }
          : undefined
      }
    >
      <span
        className={`flex items-center justify-start transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          colored ? "scale-125 origin-left" : "group-hover:scale-110 origin-left"
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8">
          <path d={skill.path} fill={fill} className="transition-colors duration-300" />
        </svg>
      </span>
      <p
        className={`font-display tracking-tight transition-colors duration-300 ${
          colored ? "text-sm font-medium text-fg sm:text-[15px]" : "text-xs text-fg/90 sm:text-sm"
        }`}
      >
        {skill.name}
      </p>
    </article>
  );
}
