import { Link } from "react-router-dom";
import Icon from "../shared/Icon";
import SectionHead from "../shared/SectionHead";
import { ArchPattern } from "../shared/ArchMotif";
import {
  BENEFITS,
  AUDIENCES,
  AUDIENCE_KEYS,
} from "../../data/audience-data";
import youthArt from "../../assets/audience/youth.svg";
import "./Audience.css";

/* Card artwork (left side of card) and button label.
   To replace the illustration, place the new file in src/assets/audience and update the import above. */
const CARD_ART = { youth: youthArt };
/* Card summary lines (kept short, max 3). Edit here; removing a section key
   falls back to cardLines in audience-data.js. */
const CARD_LINES = {
  youth: ["بيئة تفاعلية داعمة.", "تأصيل شرعي ومنهج وسطي.", "ستة مسارات متكاملة."],
};
/* Shared button label across cards */
const CARD_CTA = { youth: "اكتشف المسار" };

/* =====================================================
   2) What We Offer — horizontal timeline (vertical on mobile)
   Text comes from BENEFITS in audience-data.js (text = title, desc = optional short description)
   ===================================================== */
/**
 * Timeline icons keyed by BENEFITS[i].icon:
 * moon · heart · growth · sport · shield. Other names fall back to the standard Icon component.
 */
const ART = {
  moon: (
    <>
      <path className="tl__art-fill" d="M12 11C9.3 8.8 5.8 8.5 2.5 9.7v10c3.3-1.2 6.8-.9 9.5 1.3 2.7-2.2 6.2-2.5 9.5-1.3v-10C18.2 8.5 14.7 8.8 12 11Z" />
      <path d="M12 11v10M5.5 13.2c1.4-.2 2.7 0 3.8.6m-3.8 2.3c1.4-.2 2.7 0 3.8.6m5.4-2.9c1.1-.6 2.4-.8 3.8-.6m-3.8 3.5c1.1-.6 2.4-.8 3.8-.6" />
      <path className="tl__art-accent" d="M13.8 2.2a3.1 3.1 0 1 0 1.4 4.2 3.1 3.1 0 0 1-1.4-4.2Z" />
    </>
  ),
  heart: (
    <>
      <path className="tl__art-fill" d="M12 21S3.3 15.9 3.3 10.1a4.7 4.7 0 0 1 8.7-2.4 4.7 4.7 0 0 1 8.7 2.4C20.7 15.9 12 21 12 21Z" />
      <path className="tl__art-accent" d="M12 9.8c.5 2.1 1.3 2.9 3.4 3.4-2.1.5-2.9 1.3-3.4 3.4-.5-2.1-1.3-2.9-3.4-3.4 2.1-.5 2.9-1.3 3.4-3.4Z" />
      <path d="M19.5 2v3m-1.5-1.5h3" />
    </>
  ),
  growth: (
    <>
      <path className="tl__art-fill" d="M6.3 11.6v5.1c0 1.5 2.5 2.8 5.7 2.8s5.7-1.3 5.7-2.8v-5.1" />
      <path className="tl__art-fill" d="m2 9.2 10-4.8 10 4.8L12 14Z" />
      <path d="m12 9.2 8 3.7v3.7" />
      <circle className="tl__art-accent" cx="20" cy="17.5" r="1" />
    </>
  ),
  sport: (
    <>
      <path d="M7.5 6H4v1.8a3.4 3.4 0 0 0 4 3.4m8.5-5.2H20v1.8a3.4 3.4 0 0 1-4 3.4M12 13.5v4.3m-2.6.1h5.2l1.5 2.7H7.9Z" />
      <path className="tl__art-fill" d="M7.5 3.7h9v5.4a4.5 4.5 0 0 1-9 0Z" />
      <path className="tl__art-accent" d="m12 5.6.8 1.6 1.8.3-1.3 1.3.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.3 1.8-.3Z" />
    </>
  ),
  shield: (
    <>
      <path d="M2.5 8.2a13.5 13.5 0 0 1 19 0" />
      <path d="M5.6 11.5a9 9 0 0 1 12.8 0" />
      <path d="M8.7 14.7a4.6 4.6 0 0 1 6.6 0" />
      <path d="M12.9 16.4l-2.5 3.2h2.3l-.7 3 2.6-3.6h-2.3z" />
    </>
  ),
};

// Zigzag path (right to left): odd items high, even items low
const WAVE =
  "M90 31.4C80 31.4 80 68.6 70 68.6C60 68.6 60 31.4 50 31.4C40 31.4 40 68.6 30 68.6C20 68.6 20 31.4 10 31.4";

const WAVE_SEGMENTS = [
  ["M90 31.4C80 31.4 80 68.6 70 68.6"],
  ["M70 68.6C80 68.6 80 31.4 90 31.4", "M70 68.6C60 68.6 60 31.4 50 31.4"],
  ["M50 31.4C60 31.4 60 68.6 70 68.6", "M50 31.4C40 31.4 40 68.6 30 68.6"],
  ["M30 68.6C40 68.6 40 31.4 50 31.4", "M30 68.6C20 68.6 20 31.4 10 31.4"],
  ["M10 31.4C20 31.4 20 68.6 30 68.6"],
];

export function Offer() {
  return (
    <section
      id="offer"
      className="sec offer"
      data-theme="base"
      style={{ "--prev-bg": "var(--bg-deep)" }}
      aria-labelledby="offer-title"
    >
      <ArchPattern id="offer-arch" className="offer__pattern" />

      <div className="sec__inner">
        <SectionHead
          id="offer-title"
          className="offer__head"
          title="ماذا نقدم؟"
        />

        <ol className="tl" aria-label="ما نقدمه">
          {/* Zigzag line passing through medallion centers (31.4 and 68.6 derive from --med and --amp in CSS) */}
          <svg
            className="tl__wave"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="offer-wave-right" x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stopColor="var(--gold-hi)" />
                <stop offset="100%" stopColor="var(--gold-hi)" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="offer-wave-left" href="#offer-wave-right" x1="100%" x2="0%" />
            </defs>
            <path className="tl__wave-base" d={WAVE} />
            <path className="tl__wave-gold" d={WAVE} data-reveal />
            {WAVE_SEGMENTS.map((paths, index) => (
              <g key={paths[0]} data-highlight={index + 1}>
                {paths.map((path, segment) => (
                  <path
                    key={path}
                    className="tl__wave-highlight"
                    d={path}
                    style={{ stroke: index > 0 && segment === 0 ? "url(#offer-wave-right)" : "url(#offer-wave-left)" }}
                  />
                ))}
              </g>
            ))}
          </svg>
          <span className="tl__line" data-reveal aria-hidden="true" />
          {BENEFITS.map((b, i) => (
            <li
              key={b.icon}
              className="tl__item"
              data-reveal
              style={{ "--i": i + 2 }}
            >
              <span className="tl__node">
                {ART[b.icon] ? (
                  <svg
                    className="tl__art"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={b.icon === "shield" ? 1.1 : 1.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {ART[b.icon]}
                  </svg>
                ) : (
                  <Icon name={b.icon} />
                )}
              </span>
              <div className="tl__body">
                <h3>{b.text}</h3>
                {b.desc && <p>{b.desc}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* =====================================================
   Image gallery (placeholders shown until real photos are added)
   ===================================================== */
export function Gallery({ items }) {
  return (
    <ul className="gallery">
      {items.map((g, i) => (
        <li key={g.caption} className="gallery__item" style={{ "--n": i }}>
          {g.src ? (
            <img src={g.src} alt={g.caption} loading="lazy" decoding="async" />
          ) : (
            <span className="gallery__ph" aria-hidden="true">
              <Icon name="image" />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

/* =====================================================
   3) Who We Serve — cards linking to standalone section pages
   ===================================================== */
export default function Audience() {
  return (
    <section
      id="audience"
      className="sec audience"
      data-theme="base"
      aria-labelledby="audience-title"
    >
      <div className="sec__inner">
        <SectionHead
          id="audience-title"
          title="أقسامنا"
          lead="افتح صفحة القسم لتجد تفاصيل برنامجه ومساراته ومعرض صوره"
        />

        <div className="aud-cards">
          {AUDIENCE_KEYS.map((k, i) => {
            const a = AUDIENCES[k];
            return (
              <div
                key={k}
                id={`card-${k}`}
                className="aud-card"
                data-theme={a.theme || k}
                data-reveal
                style={{ "--i": i + 1 }}
              >
                <img
                  className="aud-card__art"
                  src={CARD_ART[k]}
                  alt=""
                  width="360"
                  height="320"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  aria-hidden="true"
                />
                <div className="aud-card__body">
                  <h3 className="aud-card__name">{a.name}</h3>
                  <ol className="aud-card__list">
                    {(CARD_LINES[k] || a.cardLines).map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ol>
                  <Link className="aud-card__btn" to={`/${k}`}>
                    {CARD_CTA[k] || `افتح صفحة ${a.name}`}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
