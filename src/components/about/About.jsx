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

function AboutBadge({ kind }) {
  return (
    <span className="about-card__badge" aria-hidden="true">
      <svg
        className="about-card__glyph"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {kind === "mission" ? (
          <>
            <path
              d="M16 9c-3-2.4-7.5-2.9-12-1.6v15.3c4.5-1.3 9-.8 12 1.6 3-2.4 7.5-2.9 12-1.6V7.4C23.5 6.1 19 6.6 16 9Z"
              fill="currentColor"
              fillOpacity=".08"
            />
            <path d="M16 9v15.3M7.5 12.1c1.7-.2 3.3 0 4.7.5m-4.7 3.5c1.7-.2 3.3 0 4.7.5M19.8 12.6c1.4-.5 3-.7 4.7-.5m-4.7 4.5c1.4-.5 3-.7 4.7-.5" />
          </>
        ) : (
          <>
            <path d="M10 15a6 6 0 0 1 12 0" fill="currentColor" fillOpacity=".12" />
            <path d="M16 4.5v2M7.9 8.2l1.5 1.5m14.7-1.5-1.5 1.5" />
            <path
              d="M4 23.5c5.8-5.8 13.9-7.1 24-4v4H4Z"
              fill="currentColor"
              fillOpacity=".08"
            />
            <path d="M4 18.5c3-.3 5.8.1 8.4 1.2M8 27.5h16" opacity=".65" />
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
                <AboutBadge kind="vision" />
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
                <AboutBadge kind="mission" />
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
