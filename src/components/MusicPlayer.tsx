import { useEffect, useRef, useState, type RefObject } from "react";
import { Pause, Play } from "lucide-react";
import { motion } from "motion/react";
import type { Track } from "@/config/siteConfig";

type Props = {
  track: Track;
  activeId: string | null;
  onActivate: (id: string | null) => void;
  tilt?: number;
  bounds?: RefObject<HTMLElement | null>;
};

function format(time: number) {
  if (!Number.isFinite(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function MusicPlayer({ track, activeId, onActivate, tilt = -3, bounds }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [canDrag, setCanDrag] = useState(false);

  useEffect(() => {
    setCanDrag(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (activeId !== track.id && !audio.paused) {
      audio.pause();
      setPlaying(false);
    }
  }, [activeId, track.id]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      onActivate(track.id);
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
      setPlaying(false);
      onActivate(null);
    }
  };

  const seek = (value: number) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    audio.currentTime = value * duration;
    setTime(audio.currentTime);
  };

  return (
    <motion.div
      drag={Boolean(bounds) && canDrag}
      dragConstraints={bounds}
      dragElastic={0.14}
      dragMomentum={false}
      whileHover={canDrag ? { scale: 1.04, zIndex: 30 } : undefined}
      whileTap={{ scale: 0.98 }}
      className={`w-[min(100%,232px)] rounded-2xl border border-white/15 bg-[#121216]/95 p-3 shadow-[0_12px_30px_rgba(0,0,0,0.4)] lg:bg-white/[0.08] lg:backdrop-blur-xl ${
        bounds && canDrag ? "cursor-grab active:cursor-grabbing" : ""
      }`}
      style={{ rotate: tilt }}
    >
      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onEnded={() => {
          setPlaying(false);
          onActivate(null);
        }}
      />
      <div className="flex items-center gap-3">
        <img
          src={track.cover}
          alt=""
          width={44}
          height={44}
          draggable={false}
          className="h-11 w-11 shrink-0 rounded-xl object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-xs font-medium text-fg">{track.title}</p>
          <p className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{track.artist}</p>
        </div>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => void toggle()}
          aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-fg text-bg transition-transform duration-200 hover:scale-105"
        >
          {playing ? <Pause size={13} /> : <Play size={13} className="translate-x-px" />}
        </button>
      </div>

      <div className="mt-2.5 flex items-center gap-2" onPointerDown={(e) => e.stopPropagation()}>
        <label className="block flex-1">
          <span className="sr-only">Seek {track.title}</span>
          <input
            data-keep-cursor
            type="range"
            min={0}
            max={1}
            step={0.001}
            value={duration ? time / duration : 0}
            aria-valuetext={`${format(time)} of ${format(duration)}`}
            onChange={(event) => seek(Number(event.target.value))}
            className="h-1 w-full cursor-pointer accent-white"
          />
        </label>
        <span className="font-mono text-[10px] tabular-nums text-muted">{format(time)}</span>
      </div>
    </motion.div>
  );
}
