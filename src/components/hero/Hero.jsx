import Birds from "./Birds";
import groupPhoto from "../../assets/hero/group.webp";
import groupPhotoMobile from "../../assets/hero/group-mobile.webp";
import { CountUp, STATS } from "../stats/Stats";
import "./Hero.css";

/* Hero copy: edit here */
const TITLE = "نرسّخ هويتنا";
const TITLE_ACCENT = "بالوحي";
const SUBTITLE = "دروس شرعية وبرامج قرآنية";

/* Stat icons ordered to match STATS: students, courses & sessions, trips & activities */
const STAT_ICONS = [
  "M2 8l10-4 10 4-10 4zM22 8v5M8 11v2a4 4 0 0 0 8 0v-2M4 21c1-4 4-4.500 8-4.500s7 .5 8 4.500",
  "M9 4H6v17h12V4h-3M9 3h6v3H9zM9 11h6M9 15h4",
  "M9 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0M6 20v-2a6 5 0 0 1 12 0v2zM6.5 7a2.500 2.500 0 1 0 0 5M17.5 7a2.500 2.500 0 1 1 0 5M2 19v-1a4 4 0 0 1 4-4M22 19v-1a4 4 0 0 0-4-4",
];

export default function Hero({ onPhoto, photoRef, intro = false }) {
  return (
    <section id="place" className="landing" aria-labelledby="place-title">
      {/* Birds */}
      <Birds paused={intro} />
      <div className="landing__copy">
        <svg className="landing__crest rise" style={{ "--i": 0 }} viewBox="0 0 420 44" aria-hidden="true">
          <path d="M0 40h172M248 40h172M180 40c0-14 8-20 18-24q9-4 12-12q3 8 12 12c10 4 18 10 18 24" />
        </svg>

        <h1 id="place-title" className="landing__title rise" style={{ "--i": 1 }}>
          {TITLE} <span>{TITLE_ACCENT}</span>
        </h1>

        <p className="landing__sub rise" style={{ "--i": 2 }}>{SUBTITLE}</p>
        <span className="landing__divider rise" style={{ "--i": 2 }} aria-hidden="true" />

      </div>

      <button type="button" className="landing__photo" onClick={onPhoto} aria-label="تكبير الصورة الجماعية">
        <picture>
          <source media="(max-width: 760px)" srcSet={groupPhotoMobile} />
          <img
            ref={photoRef}
            src={groupPhoto}
            alt="طلاب أصيل"
            width="2560"
            height="1070"
            fetchPriority="high"
            draggable="false"
          />
        </picture>
      </button>

      <ul className="landing__stats rise" style={{ "--i": 4 }} aria-label="أصيل بالأرقام">
        {STATS.map((s, i) => (
          <li key={s.label}>
            <span className="landing__num">
              <span dir="ltr">
                <CountUp to={s.value} active={!intro} />
                {s.suffix}
              </span>
            </span>
            <span className="landing__meta">
              <svg className="landing__stat-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d={STAT_ICONS[i]} />
              </svg>
              <span className="landing__label">{s.label}</span>
            </span>
          </li>
        ))}
      </ul>

      {/* Transition to "About Us": dual golden arcs over the same background with no separating fill */}
      <div className="landing__base" aria-hidden="true">
        <svg className="landing__wave" viewBox="0 0 1600 220" preserveAspectRatio="none">
          <path d="M0 24C220 104 470 182 860 200C470 196 200 128 0 50Z" />
          <path d="M1600 44C1400 112 1150 196 740 200C1160 214 1420 148 1600 72Z" />
          <path className="echo" d="M0 70C210 148 440 196 760 204C430 208 190 164 0 82Z" />
          <path className="echo" d="M1600 92C1430 160 1200 206 880 206C1210 216 1450 176 1600 104Z" />
        </svg>
      </div>
    </section>
  );
}
