import { useEffect, useRef } from "react";
import "./AmbientLight.css";

/**
 * Sunset light: a wide, faint golden beam that slowly sweeps behind the content
 * roughly once a minute to keep the background alive without distracting from reading.
 * Mounted once in App to cover all pages (home, two tracks, privacy, 404).
 *
 * Fixed layer above section backgrounds and below content (.sec__inner has z-index: 2).
 * Uses transform-only animation, pauses when the tab is hidden, and disables with reduced motion.
 */
const MOTES = Array.from({ length: 10 }, (_, i) => i);

export default function AmbientLight() {
  const ref = useRef(null);

  useEffect(() => {
    const sync = () => ref.current?.toggleAttribute("data-paused", document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  return (
    <div className="ambient" ref={ref} aria-hidden="true">
      <span className="ambient__beam" />
      <span className="ambient__beam ambient__beam--thin" />
      {MOTES.map((i) => (
        <span key={i} className={`ambient__mote ambient__mote--${i + 1}`} />
      ))}
    </div>
  );
}
