import { useEffect, useRef } from "react";

/* =====================================================
   Bird flock on the hero screen
   Two-jointed wings (tip lags behind shoulder for natural flapping),
   alternating flaps and glides, banking along the flight path,
   depth via size and opacity, and gentle scattering near the pointer.
   ===================================================== */

/* dx, dy: offset in formation (px) — hz: flap frequency — depth: proximity to viewer */
const FLOCK = [
  { dx: 0, dy: 0, size: 56, hz: 1.7, depth: 1 },
  { dx: -58, dy: 30, size: 43, hz: 1.95, depth: 0.9 },
  { dx: -46, dy: -34, size: 38, hz: 2.05, depth: 0.85 },
  { dx: -116, dy: 56, size: 33, hz: 2.2, depth: 0.75 },
  { dx: -112, dy: -48, size: 29, hz: 2.3, depth: 0.7 },
  { dx: -176, dy: 14, size: 25, hz: 2.5, depth: 0.55 },
  { dx: -215, dy: -20, size: 21, hz: 2.7, depth: 0.45 },
];

/* Alternating flight paths: start, end, and curve as fractions of viewport height */
const PATHS = [
  { from: 0.38, to: 0.06, bend: 0.06 },
  { from: 0.2, to: 0.12, bend: -0.06 },
  { from: 0.42, to: 0.16, bend: 0.08 },
];
const FLY = 13; // Crossing duration (seconds)
const REST = 3; // Pause before the next crossing
const DELAY = 0.3;

/* Draws a bird inside a 64-wide viewBox with shoulders at center. beat: flap phase, power: amplitude (0 = glide) */
function wings(beat, power) {
  const a1 = 0.16 + Math.sin(beat) * 0.62 * power; // Upper wing angle
  const a2 = a1 - 0.28 + Math.sin(beat - 1.1) * 0.6 * power; // Wingtip lags behind
  const f = (n) => n.toFixed(1);
  return [-1, 1]
    .map((s) => {
      const ex = s * 14 * Math.cos(a1);
      const ey = -14 * Math.sin(a1);
      const tx = ex + s * 17 * Math.cos(a2);
      const ty = ey - 17 * Math.sin(a2);
      return `M${s},-2Q${f(ex)},${f(ey - 4.5)} ${f(tx)},${f(ty)}Q${f(ex)},${f(ey + 1.5)} ${s},2.5Z`;
    })
    .join("");
}

const BODY = "M0,-4.5C2.6,-4 2.8,1 1.6,3.5L3,8L0,6.4L-3,8L-1.6,3.5C-2.8,1 -2.6,-4 0,-4.5Z";

export default function Birds({ paused = false }) {
  const skyRef = useRef(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const sky = skyRef.current;
    const nodes = [...sky.querySelectorAll(".bird")];
    const wingEls = nodes.map((n) => n.querySelector(".bird__wings"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -9999, y: -9999 };
    const push = FLOCK.map(() => ({ x: 0, y: 0 }));
    const phase = FLOCK.map((_, i) => i * 1.7);
    let w = sky.clientWidth;
    let h = sky.clientHeight;
    let time = 0;
    let last = 0;
    let raf = 0;
    let visible = true;

    const place = (i, x, y, tilt, scale, opacity) => {
      const b = FLOCK[i];
      nodes[i].style.opacity = opacity * (0.4 + 0.55 * b.depth);
      nodes[i].style.transform = `translate3d(${x - b.size / 2}px,${y - b.size * 0.375}px,0) rotate(${tilt}deg) scale(${scale})`;
    };

    /* Reduced motion: static flock in the upper left */
    const drawStill = () => {
      const k = Math.min(1, Math.max(0.6, w / 1000));
      FLOCK.forEach((b, i) => {
        wingEls[i].setAttribute("d", wings(1.2 + i, 0.35));
        place(i, w * 0.17 + b.dx * k, h * 0.14 + b.dy * k, -8, k, 1);
      });
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      if (pausedRef.current) return;
      time += dt;

      const k = Math.min(1, Math.max(0.6, w / 1000)); // Scale flock down on mobile
      const t = Math.max(0, time - DELAY);
      const path = PATHS[Math.floor(t / (FLY + REST)) % PATHS.length];
      const local = t % (FLY + REST);
      const span = w + 320 * k;

      FLOCK.forEach((b, i) => {
        const u = local / FLY;
        const x0 = -50 + u * span + b.dx * k + Math.sin(time * 0.7 + i * 2) * 9;
        const at = (q) => {
          const e = q * q * (3 - 2 * q);
          return h * (path.from + (path.to - path.from) * e + path.bend * Math.sin(q * Math.PI * 2));
        };
        const q = Math.min(1, Math.max(0, x0 / span));
        const slope = (at(Math.min(1, q + 0.01)) - at(Math.max(0, q - 0.01))) / (span * 0.02);

        /* Flap then glide: power varies slowly with per-bird timing */
        const power = Math.min(1, Math.max(0.08, 0.6 + Math.sin(time * 1.1 + i * 1.9)));
        phase[i] += dt * Math.PI * 2 * b.hz * (0.35 + 0.65 * power);
        wingEls[i].setAttribute("d", wings(phase[i], power));

        const y0 = at(q) + b.dy * k + Math.sin(time * 1.3 + i) * 6 + Math.sin(phase[i]) * 2.5 * power;

        /* Scatter gently away from pointer and ease back */
        const ax = x0 + push[i].x - pointer.x;
        const ay = y0 + push[i].y - pointer.y;
        const dist = Math.hypot(ax, ay) || 1;
        const force = Math.max(0, 1 - dist / 130) * 60;
        push[i].x += ((ax / dist) * force - push[i].x) * Math.min(1, dt * 4);
        push[i].y += ((ay / dist) * force - push[i].y) * Math.min(1, dt * 4);

        const tilt = (Math.atan(slope) * 180) / Math.PI * 0.7;
        place(i, x0 + push[i].x, y0 + push[i].y, tilt, k, local < FLY + 2 ? 1 : 0);
      });
    };

    const run = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (still.matches) drawStill();
      else if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const onMove = (e) => {
      const r = sky.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };

    const onUp = (e) => e.pointerType === "touch" && onLeave();

    const ro = new ResizeObserver(() => {
      w = sky.clientWidth;
      h = sky.clientHeight;
      if (still.matches) drawStill();
    });
    ro.observe(sky);
    /* Pause animation math when the hero section is out of view */
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      run();
    });
    io.observe(sky);

    const host = sky.parentElement;
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerup", onUp);
    host.addEventListener("pointercancel", onLeave);
    document.addEventListener("visibilitychange", run);
    still.addEventListener("change", run);
    run();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointercancel", onLeave);
      host.removeEventListener("pointerup", onUp);
      document.removeEventListener("visibilitychange", run);
      still.removeEventListener("change", run);
    };
  }, []);

  return (
    <div className="landing__sky" ref={skyRef} aria-hidden="true">
      {FLOCK.map((b, i) => (
        <svg key={i} className="bird" viewBox="-32 -24 64 48" style={{ width: b.size }}>
          <path className="bird__wings" />
          <path d={BODY} />
        </svg>
      ))}
    </div>
  );
}
