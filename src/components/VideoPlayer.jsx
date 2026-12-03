"use client";
import { useEffect, useRef, useState } from "react";
import { Maximize, Minimize, Pause, Play, RotateCcw, RotateCw, Volume2, VolumeX } from "lucide-react";
import "./showcase.css";

const SKIP = 5;
const clock = (s) => {
  if (!Number.isFinite(s)) return "0:00";
  const t = Math.max(0, Math.floor(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};

// A product recording inside a browser-window frame, with a full control bar:
// seekable timeline, play/pause, back and forward 5 seconds, time, mute and
// full screen. Plays muted on its own unless the viewer prefers reduced motion.
// Keys when the player has focus: Space/K play, ←/→ seek, M mute, F full screen.
export default function VideoPlayer({ src, poster, width, height, address, title }) {
  const video = useRef(null);
  const screen = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [full, setFull] = useState(false);
  const [canFull, setCanFull] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (v?.duration) setDuration(v.duration);
    // iPhone Safari has no element full screen; only show the button where it works.
    setCanFull(Boolean(screen.current?.requestFullscreen));
    const onFull = () => setFull(document.fullscreenElement === screen.current);
    document.addEventListener("fullscreenchange", onFull);
    const autoplay = v && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (autoplay) {
      // Browsers only autoplay muted video; set the property, not just the attribute.
      v.muted = true;
      v.play().catch(() => {});
    }
    // Pause while scrolled out of view, and resume only if it was paused for that reason.
    let pausedOffscreen = false;
    const io = v && new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !v.paused) { pausedOffscreen = true; v.pause(); }
      else if (entry.isIntersecting && pausedOffscreen) { pausedOffscreen = false; v.play().catch(() => {}); }
    }, { threshold: 0.25 });
    io?.observe(v);
    return () => { document.removeEventListener("fullscreenchange", onFull); io?.disconnect(); };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const toggleMute = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
  };
  const seekTo = (t) => {
    const v = video.current;
    if (!v || !v.duration) return;
    v.currentTime = Math.min(Math.max(t, 0), v.duration);
    setTime(v.currentTime);
  };
  const skip = (by) => seekTo((video.current?.currentTime || 0) + by);
  const toggleFull = () => {
    const el = screen.current;
    if (!el?.requestFullscreen) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen().catch(() => {});
  };
  const onKey = (e) => {
    if (e.target.tagName === "INPUT" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) return;
    const actions = { " ": toggle, k: toggle, K: toggle, ArrowLeft: () => skip(-SKIP), ArrowRight: () => skip(SKIP), m: toggleMute, M: toggleMute, f: toggleFull, F: toggleFull };
    if (!actions[e.key] || (e.target.tagName === "BUTTON" && e.key === " ")) return;
    e.preventDefault();
    actions[e.key]();
  };

  const played = duration ? (time / duration) * 100 : 0;

  return <figure className="is-browser">
    <div className="is-browser-bar" aria-hidden="true">
      <span className="is-browser-dots"><i /><i /><i /></span>
      <span className="is-browser-address">{address}</span>
    </div>
    <div ref={screen} className="is-browser-screen" style={{ aspectRatio: `${width} / ${height}` }} data-playing={playing || undefined} onKeyDown={onKey} role="group" aria-label={`${title} player`}>
      <video
        ref={video}
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={title}
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
      />
      {!playing && <button type="button" className="is-video-bigplay" onClick={toggle} aria-label="Play video"><Play size={30} fill="currentColor" /></button>}
      <div className="is-video-bar">
        <input
          type="range"
          className="is-video-timeline"
          min={0}
          max={duration || 0}
          step={0.1}
          value={Math.min(time, duration || 0)}
          onChange={(e) => seekTo(Number(e.target.value))}
          style={{ "--played": `${played}%` }}
          aria-label="Video timeline"
          aria-valuetext={`${clock(time)} of ${clock(duration)}`}
        />
        <div className="is-video-row">
          <button type="button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
          <button type="button" onClick={() => skip(-SKIP)} aria-label={`Back ${SKIP} seconds`} className="is-video-skip"><RotateCcw size={18} /><small>{SKIP}</small></button>
          <button type="button" onClick={() => skip(SKIP)} aria-label={`Forward ${SKIP} seconds`} className="is-video-skip"><RotateCw size={18} /><small>{SKIP}</small></button>
          <span className="is-video-time"><span>{clock(time)}</span><span className="is-video-dur"> / {clock(duration)}</span></span>
          <span className="is-video-spacer" />
          <button type="button" onClick={toggleMute} aria-label={muted ? "Unmute video" : "Mute video"}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
          {canFull && <button type="button" className="is-video-full" onClick={toggleFull} aria-label={full ? "Exit full screen" : "Full screen"}>{full ? <Minimize size={18} /> : <Maximize size={18} />}</button>}
        </div>
      </div>
    </div>
  </figure>;
}
