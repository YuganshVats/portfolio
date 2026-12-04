import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { Dust } from "@/animations/particleSystem";

export type ParticleHandle = {
  burstOut: (element: HTMLElement, color: string) => void;
  burstIn: (element: HTMLElement, color: string) => void;
  clear: () => void;
};

type Props = {
  watch: string;
};

export const ParticleCanvas = forwardRef<ParticleHandle, Props>(function ParticleCanvas({ watch }, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dustRef = useRef<Dust | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const dust = new Dust(canvas);
    dustRef.current = dust;
    const resize = () => {
      const rect = parent.getBoundingClientRect();
      dust.resize(rect.width, rect.height);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(parent);
    return () => {
      observer.disconnect();
      dust.stop();
    };
  }, []);

  useEffect(() => {
    const parent = canvasRef.current?.parentElement;
    if (!parent || !dustRef.current) return;
    const rect = parent.getBoundingClientRect();
    dustRef.current.resize(rect.width, rect.height);
  }, [watch]);

  useImperativeHandle(ref, () => ({
    burstOut: (element, color) => dustRef.current?.disintegrate(element, color),
    burstIn: (element, color) => dustRef.current?.reconstruct(element, color),
    clear: () => dustRef.current?.clear(),
  }));

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-10" aria-hidden="true" />;
});
