import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { fetchThanks } from "../../data/thanks-data";
import {
  CENTER_THANKS,
  THANKS_FORM_ENDPOINT,
  THANKS_FORM_FALLBACK_URL,
  THANKS_LEAD,
  THANKS_MAX_LEAVES,
  THANKS_TEXT_MAX,
  USE_SAMPLE_WHEN_EMPTY,
} from "../../config/config";
import { TREE, TREE_VIEW as V, placeLeaves } from "../../data/tree-layout";
import { ArchIcon } from "../shared/ArchMotif";
import SectionHead from "../shared/SectionHead";
import "./ThanksTree.css";

/* Entire tree uses a single color: #c4b06d */
const TREE_COLOR = "#c4b06d";
const DEPTH_COLORS = [
  TREE_COLOR,
  TREE_COLOR,
  TREE_COLOR,
  TREE_COLOR,
  TREE_COLOR,
  TREE_COLOR,
];

function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M20 4C10 4 4 10 4 18c0 1 0 2 .5 2.5C12 21 20 16 20 4z"
        fill="currentColor"
      />
      <path
        d="M5 19C9 14 13 10 18 6"
        fill="none"
        stroke="#24404b"
        strokeOpacity=".75"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M9.6 14.6l-.2-3.4M12.4 11.8l-.1-3.1M12.2 12.2l3.4.1M9.4 14.8l3.1.3"
        fill="none"
        stroke="#24404b"
        strokeOpacity=".5"
        strokeWidth=".9"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Chevron({ dir }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="icon"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={dir === "right" ? "M9 6l6 6-6 6" : "M15 6l-6 6 6 6"} />
    </svg>
  );
}

/** Becomes true once when the element enters the viewport (triggers tree growth animation) */
function useSeen(ref, threshold = 0.25) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, seen, threshold]);
  return seen;
}

const NAME_MAX = 40;

/**
 * "Write Your Leaf" modal dialog: only two fields (name and reason).
 * Submits to THANKS_FORM_ENDPOINT (Apps Script) without leaving the site.
 * Messages appear on the tree only after admin approval in the sheet.
 */
function ThanksDialog({ onClose, fallbackUrl }) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [trap, setTrap] = useState(""); // Hidden honeypot field for bots
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | done | demo | error
  const nameRef = useRef(null);
  const textRef = useRef(null);
  const dialogRef = useRef(null);

  // Focus first field, close on Esc, and lock background page scrolling
  useEffect(() => {
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    nameRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      // Trap focus inside the dialog
      const items = dialogRef.current?.querySelectorAll(
        "button:not([disabled]), input:not([tabindex='-1']), textarea, a[href]",
      );
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [onClose]);

  const submit = async (e) => {
    e.preventDefault();
    if (state === "sending") return;
    const n = name.trim();
    const t = text.trim();
    const next = {};
    if (!n) next.name = "اكتب اسمك.";
    if (!t) next.text = "اكتب سبب شكرك.";
    setErrors(next);
    if (next.name || next.text) {
      (next.name ? nameRef : textRef).current?.focus();
      return;
    }
    if (trap) {
      setState("unconfirmed"); // Give bots the same response without submitting
      return;
    }

    if (!THANKS_FORM_ENDPOINT) {
      // No submission endpoint configured yet
      if (fallbackUrl && fallbackUrl !== "#") {
        window.open(fallbackUrl, "_blank", "noopener,noreferrer");
        onClose();
        return;
      }
      setState(USE_SAMPLE_WHEN_EMPTY ? "demo" : "error");
      return;
    }

    setState("sending");
    try {
      // The opaque response does not let the browser verify that Apps Script saved the entry.
      await fetch(THANKS_FORM_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams({ name: n, text: t, website: "" }),
      });
      setState("unconfirmed");
    } catch {
      setState("error");
    }
  };

  const finished = state === "unconfirmed" || state === "demo";

  return (
    <div
      className="thx-modal"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="thx-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="thx-dialog-title"
        ref={dialogRef}
      >
        <button
          type="button"
          className="thx-dialog__close"
          onClick={onClose}
          aria-label="إغلاق"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {finished ? (
          <div className="thx-dialog__done" role="status">
            <span className="thx-dialog__leaf" aria-hidden="true">
              <LeafIcon />
            </span>
            <h3 id="thx-dialog-title">
              {state === "demo" ? "هذه معاينة فقط" : "أُرسل الطلب"}
            </h3>
            <p>
              {state === "demo"
                ? "لم يُربط الإرسال بعد، فلم تُحفظ رسالتك. اربط THANKS_FORM_ENDPOINT في config.js."
                : "تعذّر تأكيد حفظ رسالتك. إذا تم استلامها، فستُراجَع قبل نشرها على الشجرة."}
            </p>
            <button type="button" className="btn-primary" onClick={onClose}>
              تم
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h3 id="thx-dialog-title" className="thx-dialog__title">
              اكتب ورقتك
            </h3>
            <p className="thx-dialog__note">
              نكتفي بالاسم الأول، وتُراجَع كل رسالة قبل نشرها.
            </p>

            <label className={`thx-field${errors.name ? " has-error" : ""}`}>
              <span>الاسم الكامل</span>
              <input
                ref={nameRef}
                value={name}
                maxLength={NAME_MAX}
                autoComplete="name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "thx-err-name" : undefined}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && (
                <small
                  id="thx-err-name"
                  className="thx-field__error"
                  role="alert"
                >
                  {errors.name}
                </small>
              )}
            </label>

            <label className={`thx-field${errors.text ? " has-error" : ""}`}>
              <span>{THANKS_LEAD ? `${THANKS_LEAD}…` : "سبب شكرك"}</span>
              <textarea
                ref={textRef}
                rows={4}
                value={text}
                maxLength={THANKS_TEXT_MAX}
                aria-invalid={!!errors.text}
                aria-describedby={errors.text ? "thx-err-text" : undefined}
                onChange={(e) => setText(e.target.value)}
              />
              <em className="thx-field__count" aria-hidden="true">
                {text.length}/{THANKS_TEXT_MAX}
              </em>
              {errors.text && (
                <small
                  id="thx-err-text"
                  className="thx-field__error"
                  role="alert"
                >
                  {errors.text}
                </small>
              )}
            </label>

            {/* Honeypot field: hidden from humans, filled by bots */}
            <input
              className="thx-trap"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={trap}
              onChange={(e) => setTrap(e.target.value)}
              name="website"
            />

            {state === "error" && (
              <p className="thx-dialog__error" role="alert">
                تعذّر الإرسال الآن. حاول مرة أخرى بعد قليل.
              </p>
            )}

            <button
              type="submit"
              className="btn-primary thx-dialog__send"
              disabled={state === "sending"}
            >
              {state === "sending" ? "جارٍ الإرسال…" : "إرسال"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/**
 * Asil Board: Thanks Tree.
 * Each approved message is a leaf on the tree, with the latest at the top. Click a leaf to read its message.
 * The "Write Your Leaf" button opens a centered modal (name and reason) that submits to THANKS_FORM_ENDPOINT.
 * formUrl: fallback Google Form URL used only if THANKS_FORM_ENDPOINT is not configured.
 */
export default function ThanksTree({ formUrl = THANKS_FORM_FALLBACK_URL }) {
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [notes, setNotes] = useState([]);
  const [isSample, setIsSample] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const closeDialog = useCallback(() => setDialogOpen(false), []);
  const treeRef = useRef(null);
  const grown = useSeen(treeRef);

  useEffect(() => {
    const ctrl = new AbortController();
    fetchThanks(ctrl.signal)
      .then(({ items, isSample }) => {
        setNotes(items);
        setIsSample(isSample);
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });
    return () => ctrl.abort();
  }, []);

  // All messages are shown; the current message is the selected one (latest by default)
  const visible = notes;
  const current =
    visible.find((n) => n.id === selectedId) ?? visible[0] ?? null;
  const currentIndex = current ? visible.indexOf(current) : -1;

  // Distribute leaves across the tree, placing buds in the remaining empty spots
  const { leaves, buds } = useMemo(() => {
    const onTree = notes.slice(0, Math.min(THANKS_MAX_LEAVES, TREE.capacity));
    const { spots, buds } = placeLeaves(TREE.pool, onTree.length);
    return {
      leaves: onTree.map((note, i) => ({ note, spot: spots[i] })),
      buds,
    };
  }, [notes]);

  const step = (delta) => {
    if (!visible.length) return;
    const next = (currentIndex + delta + visible.length) % visible.length;
    setSelectedId(visible[next].id);
  };

  const left = (x) => `${((x - V.x) / V.w) * 100}%`;
  const top = (y) => `${((y - V.y) / V.h) * 100}%`;

  return (
    <section
      id="thanks"
      className="sec thanks"
      data-theme="base"
      style={{ "--prev-bg": "var(--bg-deep)" }}
      aria-labelledby="thanks-title"
    >
      <div className="sec__inner">
        <SectionHead
          id="thanks-title"
          className="thx-head"
          title="لوحة اصيل"
          lead="سجل امتنان تنبته حروف طلبتنا، لتبقى شجرة أصيل شاهدة على أثر لا يشيخ."
        />

        <div className="thx-board">
          {/* ===== Message (right): card with controls below ===== */}
          <div className="thx-card-area" data-reveal style={{ "--i": 1 }}>
            <div className="thx-live" aria-live="polite">
              {status === "loading" && (
                <div className="thx-skeleton" aria-hidden="true" />
              )}

              {status === "error" && (
                <p className="thx-empty" role="alert">
                  تعذّر تحميل الرسائل الآن. حاول مرة أخرى بعد قليل.
                </p>
              )}

              {status === "ready" && !current && (
                <p className="thx-empty">
                  الشجرة بانتظار أول ورقة. كن أنت من يبدأ، فكلمتك تهمّنا.
                </p>
              )}

              {status === "ready" && current && (
                <figure
                  className="thx-card"
                  key={current.id}
                  data-tag={current.tag}
                  style={{
                    "--quote-scale":
                      current.text.length > 140
                        ? 0.8
                        : current.text.length > 95
                          ? 0.9
                          : 1,
                  }}
                >
                  <span className="thx-card__mark" aria-hidden="true">
                    “
                  </span>
                  <blockquote className="thx-card__quote">
                    {THANKS_LEAD && (
                      <span className="thx-card__lead">{THANKS_LEAD} </span>
                    )}
                    {current.text}
                  </blockquote>
                  <figcaption>
                    <span className="thx-card__leaf" aria-hidden="true">
                      <LeafIcon />
                    </span>
                    <span className="thx-card__name">{current.name}</span>
                  </figcaption>
                </figure>
              )}
            </div>

            {/* Controls bar: navigation at the start, button at the end */}
            <div className="thx-bar">
              {status === "ready" && visible.length > 1 ? (
                <div className="thx-nav">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="الرسالة السابقة"
                  >
                    <Chevron dir="right" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="الرسالة التالية"
                  >
                    <Chevron dir="left" />
                  </button>
                  <span className="thx-nav__count" aria-hidden="true">
                    {currentIndex + 1} من {visible.length}
                  </span>
                </div>
              ) : (
                <span />
              )}
              <button
                type="button"
                className="thx-add"
                aria-haspopup="dialog"
                onClick={() => setDialogOpen(true)}
              >
                <span className="thx-add__leaf" aria-hidden="true">
                  <LeafIcon />
                </span>
                اكتب ورقتك
              </button>
            </div>
          </div>

          {/* ===== Tree (left) ===== */}
          <div className="thx-stage" data-reveal>
            <div
              className="thx-tree"
              ref={treeRef}
              data-grown={grown || undefined}
              style={{ aspectRatio: `${V.w} / ${V.h}` }}
            >
              <svg
                className="thx-svg"
                viewBox={`${V.x} ${V.y} ${V.w} ${V.h}`}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="thx-trunk-grad"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="0"
                  >
                    <stop offset="0%" stopColor="#d8c682" />
                    <stop offset="48%" stopColor="#c4b06d" />
                    <stop offset="100%" stopColor="#9c8647" />
                  </linearGradient>
                  <linearGradient
                    id="thx-ground-grad"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="0"
                  >
                    <stop offset="0%" stopColor="#c4b06d" stopOpacity="0" />
                    <stop offset="28%" stopColor="#c4b06d" stopOpacity="0.32" />
                    <stop offset="50%" stopColor="#c4b06d" stopOpacity="0.52" />
                    <stop offset="72%" stopColor="#c4b06d" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#c4b06d" stopOpacity="0" />
                  </linearGradient>
                  <radialGradient id="thx-base-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#c4b06d" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#c4b06d" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Soft grounding glow where the trunk meets the ground */}
                <ellipse
                  className="thx-base-glow"
                  cx={TREE.baseX}
                  cy={TREE.ground + 3}
                  rx="135"
                  ry="20"
                  fill="url(#thx-base-glow)"
                />

                {/* Soft ground arc fading out on both sides */}
                <path
                  className="thx-ground"
                  d={`M${TREE.baseX - 270} ${TREE.ground + 12}Q${TREE.baseX} ${TREE.ground - 12} ${TREE.baseX + 270} ${TREE.ground + 12}`}
                  stroke="url(#thx-ground-grad)"
                />

                {/* Organic tapered trunk, branch collars, and carved bark lines */}
                {TREE.trunk?.path && (
                  <g className="thx-trunk">
                    <path d={TREE.trunk.path} fill="url(#thx-trunk-grad)" />
                    {TREE.trunk.collars.map((d, i) => (
                      <path
                        key={i}
                        d={d}
                        fill="url(#thx-trunk-grad)"
                        className="thx-trunk__collar"
                      />
                    ))}
                    {TREE.trunk.lines.map((ln, i) => (
                      <path
                        key={i}
                        d={ln.d}
                        className={`thx-trunk__line thx-trunk__line--${ln.kind}`}
                      />
                    ))}
                  </g>
                )}

                {/* Upper branches (excluding depth 0 since the trunk is drawn separately) */}
                {TREE.branches
                  .filter((b) => b.depth > 0)
                  .map((b, i) => (
                    <path
                      key={i}
                      className="thx-branch"
                      d={b.d}
                      pathLength="1"
                      stroke={DEPTH_COLORS[b.depth]}
                      strokeWidth={b.w}
                      style={{ "--delay": `${b.depth * 0.34}s` }}
                    />
                  ))}
                {buds.map((s, i) => (
                  <circle key={i} className="thx-bud" cx={s.x} cy={s.y} r="3" />
                ))}
              </svg>

              <ul className="thx-leaves" aria-label="رسائل الشكر">
                {leaves.map(({ note, spot }, i) => {
                   const active = selectedId !== null && note.id === selectedId;                  return (
                    <li
                      key={note.id}
                      style={{ left: left(spot.x), top: top(spot.y) }}
                    >
                      <button
                        type="button"
                        className="thx-leaf"
                        data-tag={note.tag}
                        data-active={active || undefined}
                        style={{ "--rot": `${spot.rot}deg`, "--k": i }}
                        aria-pressed={active}
                        aria-label={`رسالة شكر من ${note.name}`}
                        onClick={() => setSelectedId(note.id)}
                      >
                        {active && (
                         <span className="thx-leaf__halo" aria-hidden="true" />
                        )}
                        <LeafIcon />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {dialogOpen && (
        <ThanksDialog onClose={closeDialog} fallbackUrl={formUrl} />
      )}
    </section>
  );
}
