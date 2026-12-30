import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [floating, setFloating] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (!playing) return;
    const update = () => setFloating(window.scrollY > 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [playing]);

  async function toggle() {
    const track = audio.current;
    if (!track) return;
    if (!track.paused) {
      track.pause();
      return;
    }
    try {
      track.volume = 0.45;
      await track.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      toast({ title: "Couldn’t play the track", description: "Please try again." });
    }
  }

  return (
    <div className="player-slot">
      <audio
        ref={audio}
        preload="none"
        src="/audio/after-hours.mp3"
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        className={`music-player ${playing && floating ? "floating" : ""}`}
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause lo-fi" : "Play lo-fi"}
      >
        <span aria-hidden="true" className={`waveform ${playing ? "playing" : ""}`}>
          {[5, 10, 16, 8, 14, 7, 4].map((height, index) => (
            <i key={index} style={{ height, animationDelay: `-${index * 0.23}s` }} />
          ))}
        </span>
        <span>{playing ? "Pause lo-fi" : "Play lo-fi"}</span>
        {playing ? <Pause size={13} fill="currentColor" /> : <Play size={12} fill="currentColor" />}
      </button>
    </div>
  );
}
