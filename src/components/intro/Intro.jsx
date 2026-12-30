import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LOCKUP } from "../../data/lockupPaths";
import { WORD_PART } from "../../data/wordLetters";
import "./Intro.css";

const SEEN_KEY = "aseel-intro-seen";
const FLY_MS = 1500; // Duration for "Asil" to ascend to the top bar (matches --fly-dur)
const SLIDE_AFTER_FILL_S = 0.6; // Slide right after the word fills in
const SEQ_AFTER_SLIDE_S = 2.2; // From slide start until the full lockup is visible (see Intro.css)
const HOLD_S = 0.9; // Hold time for the full lockup before transitioning
const REVEAL_MS = 500; // Fade out the remaining splash strip over the header

const LOCKUP_W = Number(LOCKUP.viewBox.split(" ")[2]);

// Draw order matching Arabic writing direction: alef + hamza → joined letters → ya dots
const DRAW_ORDER = [
  WORD_PART.alef,
  WORD_PART.hamza,
  WORD_PART.joined,
  ...WORD_PART.dots,
];

function readSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* Storage unavailable (e.g. private browsing): ignore */
  }
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Computes the translation and scale for "Asil" to land directly over the header logo.
 * Offsets are in SVG units (not px) because the transform applies to an inner SVG element.
 * Returns null if the target is unavailable (falls back to fading out the intro).
 */
function measureFlight(wordEl, svgEl) {
  const target = document.querySelector(".topbar__word");
  if (!wordEl || !svgEl || !target) return null;

  const t = target.getBoundingClientRect();
  if (!t.height) return null;
  const w = wordEl.getBoundingClientRect();
  const s = svgEl.getBoundingClientRect();
  if (!w.height || !s.width) return null;

  const k = s.width / LOCKUP_W; // px per SVG unit
  const tcx = t.left + t.width / 2;
  const tcy = t.top + t.height / 2;

  return {
    x: (tcx - (w.left + w.width / 2)) / k,
    y: (tcy - (w.top + w.height / 2)) / k,
    s: t.height / w.height,
    // Top bar height: background collapses upward to match this height
    navH: document.querySelector(".topbar")?.getBoundingClientRect().bottom ?? 0,
  };
}

/**
 * Intro splash screen (gradient #3e606c → #588ea2):
 *  1) "Asil" draws centered as a thin white stroke (path by path), then fills white with glow
 *  2) Slides to the right
 *  3) Divider line appears
 *  4) "Markaz Asil" appears (white letters, gold diacritics #D1B86B), then "Together We Excel"
 * All text has a soft white glow. Afterward "Asil" arcs up to the right side of the header
 * while the background collapses upward to reveal the homepage (no buttons).
 *
 * onReveal(): called as the transition starts so the parent mounts the homepage underneath.
 * onEnter():  called once the logo lands in the header so the parent unmounts the intro.
 * skipIfSeen: skips the splash if already viewed in this session.
 */
export default function Intro({ onReveal, onEnter, skipIfSeen = true }) {
  const [skip] = useState(() => skipIfSeen && readSeen());
  const [reduced] = useState(prefersReducedMotion);
  const [phase, setPhase] = useState(reduced ? "ready" : "draw"); // draw → ready → fly → reveal
  const [flight, setFlight] = useState(null);
  const svgRef = useRef(null);
  const wordRef = useRef(null);
  const flyingRef = useRef(false);
  const timers = useRef([]);

  // Per-path draw timing: longer paths take longer, starting from the right (Arabic order)
  const timing = useMemo(() => {
    const maxLen = Math.max(...LOCKUP.word.map((d) => d.length));
    const items = DRAW_ORDER.map((idx, i) => {
      const d = LOCKUP.word[idx];
      return {
        d,
        dur: 1.4 + 1.8 * (d.length / maxLen),
        delay: 0.5 + i * 0.28,
      };
    });
    const end = Math.max(...items.map((x) => x.delay + x.dur));
    const slideAt = end + SLIDE_AFTER_FILL_S;
    return { items, end, slideAt, seqEnd: slideAt + SEQ_AFTER_SLIDE_S };
  }, []);

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  // Start transition: mount homepage underneath, then fly "Asil" to the header
  const startFlight = useCallback(() => {
    if (flyingRef.current) return;
    flyingRef.current = true;
    timers.current.forEach(clearTimeout);
    markSeen();
    onReveal?.();

    if (reduced) {
      onEnter?.();
      return;
    }

    window.scrollTo({ top: 0, behavior: "instant" });
    // Wait two frames for the homepage header to render so we can measure the target logo
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        // If skipped early: finish drawing the word immediately before measuring
        svgRef.current?.classList.add("is-settled");
        const f = measureFlight(wordRef.current, svgRef.current);
        setFlight(f);
        setPhase("fly");
        // After landing, fade out the remaining splash strip to reveal the real header
        const arrive = f ? FLY_MS + 40 : 0;
        later(() => setPhase("reveal"), arrive);
        later(() => onEnter?.(), arrive + REVEAL_MS + 60);
      }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onReveal, onEnter, reduced]);

  // Timeline: CSS animation sequence → hold full lockup → start transition
  useEffect(() => {
    if (skip || reduced) return;
    later(() => setPhase("ready"), timing.seqEnd * 1000);
    later(startFlight, (timing.seqEnd + HOLD_S) * 1000);
    const list = timers.current;
    return () => list.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skip, reduced, timing.seqEnd]);

  // Reduced motion: show the completed lockup briefly then enter
  useEffect(() => {
    if (skip || !reduced) return;
    later(startFlight, 1200);
    const list = timers.current;
    return () => list.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skip, reduced]);

  // Skip immediately if already seen in this session
  useEffect(() => {
    if (skip) {
      onReveal?.();
      onEnter?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Lock scrolling on the homepage underneath during the intro
  useEffect(() => {
    if (skip) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [skip]);

  // Keyboard shortcut: Esc or Enter skips the intro
  useEffect(() => {
    if (skip) return;
    const onKey = (e) => {
      if (e.key === "Escape" || e.key === "Enter") {
        if (!e.target.closest?.("button, a")) startFlight();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [skip, startFlight]);

  if (skip) return null;

  const style = {
    "--slide-x": `${LOCKUP.slideX}px`,
    "--draw-end": `${timing.end}s`, // When stroke drawing finishes
    "--slide-at": `${timing.slideAt}s`, // When the word slides right (followed by the rest)
    ...(flight && {
      "--fly-x": `${flight.x}px`,
      "--fly-y": `${flight.y}px`,
      "--fly-s": flight.s,
      "--nav-h": `${flight.navH}px`,
    }),
  };

  const { line } = LOCKUP;

  return (
    <section
      className="intro"
      data-phase={phase}
      data-flight={
        flight
          ? "to-nav"
          : phase === "fly" || phase === "reveal"
            ? "fade"
            : undefined
      }
      style={style}
      dir="rtl"
      lang="ar"
      aria-label="مرحباً بك في مركز أصيل"
    >
      <svg
        ref={svgRef}
        className="intro__lockup"
        viewBox={LOCKUP.viewBox}
        role="img"
        aria-label="أصيل | مركز أصيل، معاً نتميّز"
      >
        {/* Everything except "Asil": fades out during the transition */}
        <g className="lk__rest">
          <rect
            className="lk__line"
            x={line.x}
            y={line.y}
            width={line.w}
            height={line.h}
          />
          {/* "Markaz Asil" (white letters, gold diacritics): single group animating together */}
          <g className="lk__markaz">
            {LOCKUP.center.white.map((d, i) => (
              <path key={i} d={d} className="lk__white" />
            ))}
            {LOCKUP.center.gold.map((d, i) => (
              <path key={i} d={d} className="lk__gold" />
            ))}
          </g>
          {/* Tagline: "Together We Excel" */}
          <g className="lk__tagline">
            {LOCKUP.tagline.white.map((d, i) => (
              <path key={i} d={d} className="lk__white" />
            ))}
            {LOCKUP.tagline.gold.map((d, i) => (
              <path key={i} d={d} className="lk__gold" />
            ))}
          </g>
        </g>

        {/* "Asil": draws centered as a stroke, fills white, slides right, then flies to the header */}
        <g className="lk__flyx">
          <g className="lk__fly" ref={wordRef}>
            <g className="lk__word">
              {/* Stroke: each path draws in turn then fades as the fill appears */}
              <g className="lk__stroke" aria-hidden="true">
                {timing.items.map((it, i) => (
                  <path
                    key={i}
                    d={it.d}
                    pathLength="1"
                    fillRule="evenodd"
                    style={{ "--delay": `${it.delay}s`, "--dur": `${it.dur}s` }}
                  />
                ))}
              </g>
              {/* Fill: solid white word */}
              <g className="lk__fill">
                {LOCKUP.word.map((d, i) => (
                  <path key={i} d={d} className="lk__white" />
                ))}
              </g>
            </g>
          </g>
        </g>
      </svg>
    </section>
  );
}
