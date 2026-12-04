import { useRef, type ReactNode } from "react";
import { scrollToSection } from "@/hooks/useLenis";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline";
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  ariaLabel?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[13px] font-medium tracking-tight transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]";

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "solid",
  className = "",
  external,
  type = "button",
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (event: React.PointerEvent) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    node.style.transform = `translate(${x * 0.28}px, ${y * 0.32}px)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0px, 0px)";
  };

  const classes = `${base} ${
    variant === "solid"
      ? "bg-fg text-bg hover:bg-bg hover:text-fg border border-fg"
      : "border border-line bg-transparent text-fg hover:bg-fg hover:text-bg"
  } ${className}`;

  const handleClick = (event: React.MouseEvent) => {
    if (href?.startsWith("#")) {
      event.preventDefault();
      scrollToSection(href.slice(1));
    }
    onClick?.();
  };

  if (href && !href.startsWith("#")) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={classes}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={handleClick}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        aria-label={ariaLabel}
        data-cursor="true"
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      className={classes}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={handleClick}
      aria-label={ariaLabel}
      data-cursor="true"
    >
      {children}
    </button>
  );
}
