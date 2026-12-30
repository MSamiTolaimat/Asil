import SectionHead from "../shared/SectionHead";
import { ABOUT } from "../../data/audience-data";
import { USE_SAMPLE_WHEN_EMPTY } from "../../config/config";
import "./About.css";

/**
 * About Us: centered heading and definition, side-by-side Vision and Mission cards,
 * and an optional name meaning below.
 * All illustrations are custom line icons with subtle fill (no stars).
 * Content comes from ABOUT in audience-data.js (definition, vision, mission, nameMeaning).
 * Empty fields automatically hide their card or line.
 * When vision and mission are empty and USE_SAMPLE_WHEN_EMPTY = true, sample preview text is shown.
 */

/* Sample preview text (hidden once real vision and mission text are provided) */
const SAMPLE = {
  mission: "هنا تُكتب رسالة أصيل في جملة واضحة.",
  vision: "هنا تُكتب رؤية أصيل في جملة واحدة واضحة، تصف المكان الذي نطمح أن نكون عليه.",
};

/* ---------- Icons (fine linework with light fill on a 24x24 grid, no stars) ---------- */
const FILL = { fill: "currentColor", fillOpacity: 0.13 };

/* Vision badge: slowly rotating lens/compass rings with a centered mountain peak and flag */
function VisionBadge({ kind = "vision" }) {
  return (
    <span className="about-card__badge" aria-hidden="true">
      <svg className="about-card__lens" viewBox="-100 -100 200 200">
        <circle className="about-card__orbit" r="94" />
        <circle className="about-card__ticks" r="82" />
        <circle className="about-card__ring" r="66" />
        <circle className="about-card__dot" cx="0" cy="-94" r="4.5" />
        <circle className="about-card__dot" cx="94" cy="0" r="4.5" />
        <circle className="about-card__dot" cx="0" cy="94" r="4.5" />
        <circle className="about-card__dot" cx="-94" cy="0" r="4.5" />
      </svg>
      <svg
        className="about-card__glyph"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {kind === "mission" ? (
          <>
            {/* Open book: mission */}
            <path d="M2.4 6.2c3.1-1.5 6.6-1.3 9.6 1 3-2.3 6.5-2.5 9.6-1v12.6c-3.1-1.5-6.6-1.3-9.6 1-3-2.3-6.5-2.5-9.6-1z" {...FILL} />
            <path d="M12 7.2V20" />
            <path d="M5 9.4c1.6-.3 3.2-.2 4.6.4M5 12.6c1.6-.3 3.2-.2 4.6.4M19 9.4c-1.6-.3-3.2-.2-4.6.4M19 12.6c-1.6-.3-3.2-.2-4.6.4" opacity=".55" />
          </>
        ) : (
          <>
            <path d="M2.4 20.2 9.4 8l3.7 6.3 2.2-3.3 6.3 9.2z" {...FILL} />
            <path d="M9.4 8 7.6 11.1l1.8-.9 1.4.9z" opacity=".55" />
            <path d="M9.4 8V2.9" />
            <path d="M9.4 2.9h5l-1.4 1.8 1.4 1.8h-5z" {...FILL} fillOpacity=".35" />
            <path d="M2 20.7h20" opacity=".5" />
          </>
        )}
      </svg>
    </span>
  );
}

/* Decorative divider: gold line with a centered diamond */
const Rule = ({ className = "" }) => <span className={`about__rule ${className}`} aria-hidden="true" />;

export default function About() {
  const real = ABOUT.vision || ABOUT.mission;
  const sample = USE_SAMPLE_WHEN_EMPTY && !real;
  const vision = sample ? SAMPLE.vision : ABOUT.vision;
  const mission = sample ? SAMPLE.mission : ABOUT.mission;
  const hasCards = Boolean(vision) || Boolean(mission);

  return (
    <section
      id="about"
      className="sec about"
      data-theme="base"
      style={{ "--prev-bg": "var(--bg-deep)" }}
      aria-labelledby="about-title"
    >
      <div className="sec__inner">
        <SectionHead
          id="about-title"
          className="about__head"
          title="من نحن؟"
          lead={ABOUT.definition}
        />

        {hasCards && (
          <div className="about__cards">
            {vision && (
              <article className="about-card about-card--vision" data-reveal style={{ "--i": 2 }}>
                {/* Large corner watermark */}
                <svg className="about-card__mark" viewBox="-100 -100 200 200" aria-hidden="true">
                  <circle r="92" />
                  <circle r="70" strokeDasharray="1.5 7" />
                  <circle r="48" />
                  <path d="M0-100V-82M0 100V82M-100 0H-82M100 0H82" />
                </svg>
                <VisionBadge />
                <h3 className="about-card__title">رؤيتنا</h3>
                <p className="about-card__vision">{vision}</p>
              </article>
            )}

            {mission && (
              <article className="about-card about-card--vision about-card--mission" data-reveal style={{ "--i": 3 }}>
                <svg className="about-card__mark" viewBox="-100 -100 200 200" aria-hidden="true">
                  <circle r="92" />
                  <circle r="70" strokeDasharray="1.5 7" />
                  <circle r="48" />
                  <path d="M0-100V-82M0 100V82M-100 0H-82M100 0H82" />
                </svg>
                <VisionBadge kind="mission" />
                <h3 className="about-card__title">رسالتنا</h3>
                <p className="about-card__vision">{mission}</p>
              </article>
            )}
          </div>
        )}

        {sample && (
          <p className="about__sample">
            عرض تجريبي: اكتب الرؤية والرسالة في ABOUT داخل data/audience-data.js.
          </p>
        )}

        {ABOUT.nameMeaning && (
          <figure className="about__name" data-reveal>
            <Rule />
            <figcaption>معنى اسم «أصيل»</figcaption>
            <blockquote>{ABOUT.nameMeaning}</blockquote>
          </figure>
        )}
      </div>
    </section>
  );
}
