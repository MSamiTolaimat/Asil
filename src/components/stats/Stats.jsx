import { useEffect, useRef, useState } from "react";
import "./Stats.css";

/**
 * قسم الإحصائيات: يظهر مباشرة تحت الشاشة الرئيسية.
 * الأرقام محسوبة من بيانات الموقع نفسها (audience-data.js)، فلا تحتاج تحديثاً يدوياً
 * كلما أضفت برنامجاً أو هدفاً. لإضافة رقم خاص (عدد الطلاب مثلاً) أضف عنصراً إلى STATS
 * بالشكل { value: 120, suffix: "+", label: "طالب وطالبة" }.
 */

export const STATS = [
  { value: 600, suffix: "+", label: "طالب جامعي" },
  { value: 50, suffix: "+", label: "مادة ولقاء" },
  { value: 20, suffix: "+", label: "رحلة ونشاط" },
];

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** عدّاد يرتفع من الصفر عند ظهور القسم (يُعرض الرقم النهائي فوراً عند تقليل الحركة) */
export function CountUp({ to, active }) {
  const [n, setN] = useState(reduced() ? to : 0);

  useEffect(() => {
    if (!active) return undefined;
    if (reduced()) {
      setN(to);
      return undefined;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1400;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, to]);

  return <>{n.toLocaleString("en-US")}</>;
}

export default function Stats({
  items = STATS,
  id = "stats",
  label = "أصيل بالأرقام",
  theme = "base",
}) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id={id}
      className="stats"
      data-theme={theme || undefined}
      aria-label={label}
      ref={ref}
    >
      <ul className="stats__grid">
        {items.map((s, i) => (
          <li
            key={s.label}
            className="stats__item"
            data-reveal
            style={{ "--i": i }}
          >
            <span className="stats__value">
              <CountUp to={s.value} active={seen} />
              {s.suffix ? <span className="stats__suffix">{s.suffix}</span> : null}
            </span>
            <span className="stats__label">{s.label}</span>
            {s.note ? <span className="stats__note">{s.note}</span> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
