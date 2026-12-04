import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const node = dot.current;
    if (!fine || !node) return;
    document.documentElement.classList.add("has-cursor");

    const move = (event: PointerEvent) => {
      node.style.left = `${event.clientX}px`;
      node.style.top = `${event.clientY}px`;
    };
    const over = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const hot = target?.closest("a, button, input, [data-cursor], summary, label");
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

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg mix-blend-difference transition-[width,height,background-color,border-color] duration-200 [.is-hot]:h-11 [.is-hot]:w-11 [.is-hot]:border [.is-hot]:border-fg [.is-hot]:bg-transparent md:block"
    />
  );
}
