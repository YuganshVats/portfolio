import type { ReactNode } from "react";
import { useTypewriter } from "@/hooks/useTypewriter";

type Props = {
  active: boolean;
  speed: number;
  heading: string;
  description: string;
  username: string;
  cta: ReactNode;
};

function Caret({ on }: { on: boolean }) {
  if (!on) return null;
  return <span className="ml-0.5 inline-block w-[1px] animate-pulse bg-fg align-middle" style={{ height: "0.9em" }} />;
}

export function TypewriterHeading({ active, speed, heading, description, username, cta }: Props) {
  const title = useTypewriter(heading, speed, active);
  const body = useTypewriter(description, speed + 6, title.done);
  const handle = useTypewriter(username, Math.max(24, speed - 8), body.done);

  return (
    <div className="relative z-20 max-w-xl">
      <h3 className="font-display text-3xl leading-tight tracking-tight md:text-5xl">
        {title.value}
        <Caret on={active && !title.done} />
      </h3>
      <p className="mt-4 min-h-[4.5rem] text-sm leading-relaxed text-muted md:text-base">
        {body.value}
        <Caret on={title.done && !body.done} />
      </p>
      <p className="mt-4 min-h-6 font-mono text-xs uppercase tracking-[0.18em]">
        {handle.value}
        <Caret on={body.done && !handle.done} />
      </p>
      <div className={`mt-6 transition-opacity duration-500 ${handle.done ? "opacity-100" : "opacity-0"}`}>{cta}</div>
    </div>
  );
}
