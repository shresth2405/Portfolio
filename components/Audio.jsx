"use client";
import { useEffect, useRef } from "react";

export default function BackgroundAudio({ playing = false }) {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.25;

    if (playing) {
      audio.play().catch(() => {
        // Browser blocked playback until user gesture
      });
    } else {
      audio.pause();
    }
  }, [playing]);

  return (
    <audio ref={audioRef} loop preload="none" hidden>
      <source src="/assets/bg.mp3" type="audio/mpeg" />
    </audio>
  );
}
