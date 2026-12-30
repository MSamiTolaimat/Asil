/* سرب يعبر السماء صاعداً من اليسار إلى اليمين ثم يعود بعد لحظات.
   لكل طائر: حجمه، موضعه داخل السرب (dx,dy بالبكسل)، تأخيره، وسرعة رفرفته. */
const FLOCK = [
  { size: 46, dx: 0, dy: 0, delay: 0, flap: 0.9 },
  { size: 34, dx: -54, dy: 30, delay: 0.35, flap: 0.78 },
  { size: 30, dx: -28, dy: -30, delay: 0.6, flap: 0.72 },
  { size: 24, dx: -100, dy: 6, delay: 0.95, flap: 0.66 },
];

export default function Birds() {
  return (
    <div className="landing__sky" aria-hidden="true">
      {FLOCK.map((b, i) => (
        <span
          key={i}
          className="bird"
          style={{
            "--size": `${b.size}px`,
            "--dx": `${b.dx}px`,
            "--dy": `${b.dy}px`,
            "--delay": `${b.delay}s`,
            "--flap": `${b.flap}s`,
          }}
        >
          <span className="bird__rise">
            <svg viewBox="0 0 32 24">
              <path className="bird__wing bird__wing--l" d="M2 14q9-8 14 2" />
              <path className="bird__wing bird__wing--r" d="M16 16q5-10 14-5" />
            </svg>
          </span>
        </span>
      ))}
    </div>
  );
}
