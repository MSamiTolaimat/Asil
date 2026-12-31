import { useEffect, useRef } from "react";

const FLOCK = [
  { offset: 0, drop: 0, size: 33, phase: 0, opacity: 0.62 },
  { offset: 34, drop: 9, size: 25, phase: 1.8, opacity: 0.49 },
  { offset: 62, drop: -6, size: 20, phase: 3.2, opacity: 0.41 },
  { offset: 91, drop: 3, size: 16, phase: 4.7, opacity: 0.33 },
];
const DELAY = 1.1;
const FLIGHT = 6.8;
const BODY = "M0,-4.5C2.2,-4.5 2.5,-0.5 1.5,2.4L2.4,6.6L0,5.6L-2.4,6.6L-1.5,2.4C-2.5,-0.5 -2.2,-4.5 0,-4.5Z";

function wings(beat, power, bank) {
  return [-1, 1].map((side) => {
    const lift = Math.sin(beat) * 7 * power;
    const tipLift = Math.sin(beat - 0.65) * 13 * power;
    const elbow = -4 - lift + side * bank;
    const tip = 1 - lift - tipLift + side * bank * 2;
    const reach = 30 + side * bank;
    return 'M0,-1 Q' + side * 11 + ',' + (elbow - 3) + ' ' + side * 17 + ',' + elbow
      + ' Q' + side * 24 + ',' + (tip - 3) + ' ' + side * reach + ',' + tip
      + ' Q' + side * 21 + ',' + (tip + 2) + ' ' + side * 15 + ',' + (elbow + 4)
      + ' Q' + side * 7 + ',4 0,2Z';
  }).join(" ");
}

export default function Birds({ paused = false }) {
  const skyRef = useRef(null);

  useEffect(() => {
    const sky = skyRef.current;
    const birds = [...sky.querySelectorAll(".bird")];
    const wingPaths = birds.map((bird) => bird.querySelector(".bird__wings"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 760px)");
    let width = sky.clientWidth;
    let visible = false;
    let elapsed = 0;
    let previous = null;
    let raf = 0;

    function draw() {
      const compact = mobile.matches;
      const still = reduced.matches;
      const count = compact || still ? 2 : FLOCK.length;
      const scale = compact ? 0.66 : 1;
      const progress = (elapsed - DELAY) / FLIGHT;
      const at = Math.max(0, Math.min(1, progress));
      const fade = Math.max(0, Math.min(1, progress * 5, (1 - progress) * 5));
      const active = !paused && (still || fade > 0);

      FLOCK.forEach((bird, i) => {
        if (!active || i >= count) {
          birds[i].style.opacity = "0";
          return;
        }

        const x = still ? width * 0.16 - bird.offset * scale
          : -24 + at * (width * (compact ? 0.31 : 0.34) + 24) - bird.offset * scale;
        const y = (compact ? 14 : 28) + bird.drop * scale + (still ? 0 : (1 - at) * 12);
        const flap = still ? 0.24 : Math.pow(Math.max(0, Math.sin(elapsed * 1.5 + bird.phase)), 2);
        const bank = still ? 0.8 : Math.sin(at * Math.PI) * 1.4;
        wingPaths[i].setAttribute("d", wings(elapsed * 8 + bird.phase, flap, bank));
        birds[i].style.opacity = String(bird.opacity * (still ? 1 : fade));
        birds[i].style.transform = 'translate3d(' + (x - bird.size / 2) + 'px,'
          + (y - bird.size * 0.375) + 'px,0) rotate(' + (-8 + bank) + 'deg) scale(' + scale + ')';
      });
    }

    function tick(now) {
      elapsed += previous === null ? 0 : Math.min(0.05, (now - previous) / 1000);
      previous = now;
      draw();
      if (elapsed < DELAY + FLIGHT) raf = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(raf);
      previous = null;
      draw();
      if (!paused && !reduced.matches && visible && !document.hidden && elapsed < DELAY + FLIGHT) {
        raf = requestAnimationFrame(tick);
      }
    }

    const resize = new ResizeObserver(() => {
      width = sky.clientWidth;
      draw();
    });
    resize.observe(sky);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    intersection.observe(sky);

    reduced.addEventListener("change", sync);
    mobile.addEventListener("change", draw);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      intersection.disconnect();
      reduced.removeEventListener("change", sync);
      mobile.removeEventListener("change", draw);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused]);

  return (
    <div className="landing__sky" ref={skyRef} aria-hidden="true">
      {FLOCK.map((bird) => (
        <svg key={bird.offset} className="bird" viewBox="-32 -24 64 48" style={{ width: bird.size }}>
          <path className="bird__wings" />
          <path d={BODY} />
        </svg>
      ))}
    </div>
  );
}
