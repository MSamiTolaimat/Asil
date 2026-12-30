import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LOCKUP } from "../../data/lockupPaths";
import { WORD_PART } from "../../data/wordLetters";
import "./Intro.css";

const SEEN_KEY = "aseel-intro-seen";
const FLY_MS = 1500; // مدة صعود كلمة «أصيل» إلى الشريط العلوي (مطابقة لـ --fly-dur)
const SLIDE_AFTER_FILL_S = 0.6; // الانزلاق إلى اليمين بعد امتلاء الكلمة
const SEQ_AFTER_SLIDE_S = 2.2; // من بدء الانزلاق حتى اكتمال ظهور الشعار (انظر Intro.css)
const HOLD_S = 0.9; // مدة بقاء الشعار كاملاً قبل الانتقال
const REVEAL_MS = 500; // تلاشي الشريط المتبقي من الخلفية فوق الشريط العلوي

const LOCKUP_W = Number(LOCKUP.viewBox.split(" ")[2]);

// ترتيب رسم مسارات كلمة «أصيل» كما تُكتب العربية: أ (ألف ثم همزة) ← ص ي ل ← نقطتا الياء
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
    /* التخزين غير متاح (وضع خاص مثلاً): لا مشكلة */
  }
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * يحسب إزاحة كلمة «أصيل» وتصغيرها لتستقر تماماً فوق شعار الشريط العلوي.
 * الإزاحة بوحدات الـSVG (وليس بكسل) لأن التحويل يُطبَّق على عنصر داخل الـSVG.
 * يرجع null إن لم يتوفر الهدف (فنكتفي بتلاشي المقدمة).
 */
function measureFlight(wordEl, svgEl) {
  const target = document.querySelector(".topbar__word");
  if (!wordEl || !svgEl || !target) return null;

  const t = target.getBoundingClientRect();
  if (!t.height) return null;
  const w = wordEl.getBoundingClientRect();
  const s = svgEl.getBoundingClientRect();
  if (!w.height || !s.width) return null;

  const k = s.width / LOCKUP_W; // بكسل لكل وحدة SVG
  const tcx = t.left + t.width / 2;
  const tcy = t.top + t.height / 2;

  return {
    x: (tcx - (w.left + w.width / 2)) / k,
    y: (tcy - (w.top + w.height / 2)) / k,
    s: t.height / w.height,
    // ارتفاع الشريط العلوي: الخلفية تنطوي صعوداً حتى تصير بحجمه
    navH: document.querySelector(".topbar")?.getBoundingClientRect().bottom ?? 0,
  };
}

/**
 * صفحة الافتتاح (خلفية متدرجة #3e606c ← #588ea2):
 *  1) تُرسم كلمة «أصيل» في وسط الشاشة بخط أبيض رفيع (مساراً بعد مسار)
 *     ثم تمتلئ بالأبيض مع توهج — كما في الإصدار الأول
 *  2) تنزلق إلى اليمين
 *  3) يظهر الخط الفاصل
 *  4) يظهر «مركز أصيل» (بالأبيض والتشكيل بالذهبي #D1B86B) ثم «معاً نتميّز»
 * وكل الكلام بتوهج أبيض خفيف. بعدها تصعد كلمة «أصيل» في مسار منحنٍ إلى يمين
 * الشريط العلوي، وتنطوي الخلفية صعوداً معها فتكشف الصفحة الرئيسية (لا أزرار).
 *
 * onReveal(): تُستدعى لحظة بدء الانتقال، ليركّب الأب الصفحة الرئيسية تحت المقدمة.
 * onEnter():  تُستدعى بعد استقرار الشعار في الشريط، ليزيل الأب المقدمة.
 * skipIfSeen: لا تظهر الصفحة مرة ثانية في نفس الجلسة.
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

  // توقيت رسم كل مسار: الأطول يأخذ وقتاً أطول، والبدء من اليمين كما تُكتب العربية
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

  // بدء الانتقال: الرئيسية تُركَّب تحتنا، ثم تطير «أصيل» إلى الشريط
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
    // إطاران: ننتظر أن ترسم الرئيسية شريطها العلوي لنقيس موضع الشعار فيه
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        // إن اختُصرت المقدمة مبكراً: نُكمل رسم الكلمة فوراً قبل القياس
        svgRef.current?.classList.add("is-settled");
        const f = measureFlight(wordRef.current, svgRef.current);
        setFlight(f);
        setPhase("fly");
        // بعد وصول الشعار يتلاشى ما بقي من الخلفية فيظهر الشريط العلوي الحقيقي
        const arrive = f ? FLY_MS + 40 : 0;
        later(() => setPhase("reveal"), arrive);
        later(() => onEnter?.(), arrive + REVEAL_MS + 60);
      }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onReveal, onEnter, reduced]);

  // الجدول الزمني: تسلسل الحركة (CSS) ← بقاء الشعار كاملاً ← الانتقال
  useEffect(() => {
    if (skip || reduced) return;
    later(() => setPhase("ready"), timing.seqEnd * 1000);
    later(startFlight, (timing.seqEnd + HOLD_S) * 1000);
    const list = timers.current;
    return () => list.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skip, reduced, timing.seqEnd]);

  // مع تقليل الحركة: نعرض الشعار مكتملاً لحظة ثم ندخل
  useEffect(() => {
    if (skip || !reduced) return;
    later(startFlight, 1200);
    const list = timers.current;
    return () => list.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skip, reduced]);

  // إن سبق أن رأى الزائر الصفحة في هذه الجلسة، ندخل مباشرة
  useEffect(() => {
    if (skip) {
      onReveal?.();
      onEnter?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // نمنع تمرير الصفحة الرئيسية الظاهرة تحتنا أثناء المقدمة
  useEffect(() => {
    if (skip) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [skip]);

  // لوحة المفاتيح (لمن لا يستعمل الفأرة): Esc أو Enter يختصران المقدمة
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
    "--draw-end": `${timing.end}s`, // لحظة انتهاء رسم الخط
    "--slide-at": `${timing.slideAt}s`, // لحظة انزلاق الكلمة (وبعدها بقية التسلسل)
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
        {/* كل ما عدا كلمة «أصيل»: يتلاشى عند الانتقال */}
        <g className="lk__rest">
          <rect
            className="lk__line"
            x={line.x}
            y={line.y}
            width={line.w}
            height={line.h}
          />
          {/* «مركز أصيل» (الحروف بالأبيض والتشكيل بالذهبي): مجموعة واحدة تظهر معاً */}
          <g className="lk__markaz">
            {LOCKUP.center.white.map((d, i) => (
              <path key={i} d={d} className="lk__white" />
            ))}
            {LOCKUP.center.gold.map((d, i) => (
              <path key={i} d={d} className="lk__gold" />
            ))}
          </g>
          {/* الجملة: «معاً نتميّز» */}
          <g className="lk__tagline">
            {LOCKUP.tagline.white.map((d, i) => (
              <path key={i} d={d} className="lk__white" />
            ))}
            {LOCKUP.tagline.gold.map((d, i) => (
              <path key={i} d={d} className="lk__gold" />
            ))}
          </g>
        </g>

        {/* كلمة «أصيل»: تُرسم في الوسط بخط ثم تمتلئ، ثم تنزلق يميناً ثم تطير إلى الشريط */}
        <g className="lk__flyx">
          <g className="lk__fly" ref={wordRef}>
            <g className="lk__word">
              {/* الخط: كل مسار يُرسم بدوره ثم يتلاشى عند امتلاء الكلمة */}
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
              {/* التعبئة: الكلمة بلونها الأبيض */}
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
