"use client";

import { useRef, useState } from "react";
import { Play, Pause, Volume2 } from "lucide-react";

export function AudioPlayer({ src }: { src?: string | null }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  if (!src) return null;

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <audio ref={audioRef} src={src} loop preload="none" />
      <button
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="flex items-center gap-2 px-4 py-2 bg-paper border border-brown/20 rounded-sm text-sm text-charcoal shadow-sm hover:bg-ivory-deep transition-colors"
      >
        {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        <Volume2 className="w-4 h-4 text-brown" />
      </button>
    </div>
  );
}
