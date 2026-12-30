import Icon from "../shared/Icon";
import SectionHead from "../shared/SectionHead";
import { GOALS } from "../../data/audience-data";
import "./Goals.css";

/**
 * General goals: centered heading and lead sentence, followed by goal cards (six, in two rows).
 * Each card: gold icon, title, decorative divider, and description.
 * Text comes from GOALS in audience-data.js (label: goal title, text: description).
 */

/**
 * Goal icons in card order: compass, palm, mind (head and gears).
 * The first two are from Lucide; the third is custom-drawn in the same style.
 * Used according to the goal's icon name (icon); otherwise falls back to standard Icon.
 */
const GOAL_ART = {
  // Compass: understanding reality and belonging
  compass: (
  <g key="compass">
    <circle cx="12" cy="12" r="10" />
    <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" fill="currentColor" fillOpacity="0.15" />
  </g>
  ),
  // Palm (currently unused)
  palm: (
  <g key="palm">
    <path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4" />
    <path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3" />
    <path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35" />
    <path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14" />
  </g>
  ),
  // Mind: refining behavior and personality balance
  mind: (
  <g key="mind">
    <path d="M12 2.5C8.2 2.4 5.2 4.6 4.4 8C4.2 9.6 4.2 10.6 4.3 11.4L1.9 14L3.1 14.6L3.3 16.3L4.4 17.2L4.5 19Q8.6 20.2 11 18.2L11.6 16.6 M8.4 19.7L8.7 21.7 M14 21.7L14.2 16.6Q14.4 14.8 15.6 14" />
    <path d="M20.42 5.97 L21.08 6.08 L21.08 6.72 L20.42 6.83 L20.15 7.65 L20.63 8.13 L20.25 8.65 L19.64 8.34 L18.95 8.85 L19.05 9.52 L18.44 9.72 L18.13 9.12 L17.27 9.12 L16.96 9.72 L16.35 9.52 L16.45 8.85 L15.76 8.34 L15.15 8.65 L14.77 8.13 L15.25 7.65 L14.98 6.83 L14.32 6.72 L14.32 6.08 L14.98 5.97 L15.25 5.15 L14.77 4.67 L15.15 4.15 L15.76 4.46 L16.45 3.95 L16.35 3.28 L16.96 3.08 L17.27 3.68 L18.13 3.68 L18.44 3.08 L19.05 3.28 L18.95 3.95 L19.64 4.46 L20.25 4.15 L20.63 4.67 L20.15 5.15Z M19.05 6.40A1.35 1.35 0 1 0 16.35 6.40A1.35 1.35 0 1 0 19.05 6.40Z" />
    <path d="M11.52 6.91 L12.08 7.01 L12.08 7.59 L11.52 7.69 L11.25 8.42 L11.62 8.87 L11.25 9.31 L10.75 9.02 L10.07 9.41 L10.07 9.99 L9.50 10.09 L9.30 9.55 L8.53 9.41 L8.16 9.86 L7.65 9.57 L7.85 9.02 L7.35 8.42 L6.78 8.53 L6.58 7.98 L7.08 7.69 L7.08 6.91 L6.58 6.62 L6.78 6.07 L7.35 6.18 L7.85 5.58 L7.65 5.03 L8.16 4.74 L8.53 5.19 L9.30 5.05 L9.50 4.51 L10.07 4.61 L10.07 5.19 L10.75 5.58 L11.25 5.29 L11.62 5.73 L11.25 6.17Z M10.20 7.30A0.9 0.9 0 1 0 8.40 7.30A0.9 0.9 0 1 0 10.20 7.30Z" />
    <path d="M14.91 12.44 L15.38 12.53 L15.38 13.07 L14.91 13.16 L14.64 13.83 L14.91 14.22 L14.52 14.61 L14.13 14.34 L13.46 14.61 L13.37 15.08 L12.83 15.08 L12.74 14.61 L12.07 14.34 L11.68 14.61 L11.29 14.22 L11.56 13.83 L11.29 13.16 L10.82 13.07 L10.82 12.53 L11.29 12.44 L11.56 11.77 L11.29 11.38 L11.68 10.99 L12.07 11.26 L12.74 10.99 L12.83 10.52 L13.37 10.52 L13.46 10.99 L14.13 11.26 L14.52 10.99 L14.91 11.38 L14.64 11.77Z M13.80 12.80A0.7 0.7 0 1 0 12.40 12.80A0.7 0.7 0 1 0 13.80 12.80Z" />
    <path d="M20.4 12.2Q20.7 13.5 22 13.8Q20.7 14.1 20.4 15.4Q20.1 14.1 18.8 13.8Q20.1 13.5 20.4 12.2Z" fill="currentColor" fillOpacity="0.25" />
  </g>
  ),
  // Leadership, thinking, and job market: lightbulb (thinking & creativity) + flag on peak (leadership) + briefcase (job market)
  leadwork: (
  <g key="leadwork">
    {/* Idea lightbulb */}
    <path d="M5.1 10.2A4.6 4.6 0 1 1 9.3 10.2c-.6.5-.9 1-.9 1.7H6c0-.7-.3-1.2-.9-1.7z" fill="currentColor" fillOpacity="0.15" />
    <path d="M6.1 13.4h2.2" />
    <path d="M7.2 .2v.8M2.9 1.6l.6.6M11.5 1.6l-.6.6M1 6.1h.8M12.6 6.1h.8" opacity="0.6" />
    {/* Leadership flag */}
    <path d="M19.5 15.5V5" />
    <path d="M19.5 5h3.4l-1.1 1.7 1.1 1.7h-3.4z" fill="currentColor" fillOpacity="0.3" />
    {/* Briefcase */}
    <rect x="2.5" y="15.5" width="19" height="6.5" rx="1.4" fill="currentColor" fillOpacity="0.12" />
    <path d="M12 15.5v-1.3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.3" />
    <path d="M2.5 18.7h19" opacity="0.55" />
    <rect x="10.8" y="17.7" width="2.4" height="2" rx="0.4" fill="currentColor" fillOpacity="0.3" />
  </g>
  ),
  // Brotherhood, coexistence, and initiative: three close figures (united group) crowned by a heart
  heart: (
  <g key="heart">
    {/* Heart of brotherhood */}
    <path d="M12 6.3C12 6.3 9.1 4.6 9.1 2.8A1.5 1.5 0 0 1 12 2.2A1.5 1.5 0 0 1 14.9 2.8C14.9 4.6 12 6.3 12 6.3Z" fill="currentColor" fillOpacity="0.3" />
    {/* Center figure */}
    <circle cx="12" cy="10.2" r="2.3" fill="currentColor" fillOpacity="0.15" />
    <path d="M7.6 19.2C7.6 15.9 9.5 14 12 14S16.4 15.9 16.4 19.2" fill="currentColor" fillOpacity="0.12" />
    {/* Side figures */}
    <circle cx="4.9" cy="12" r="1.8" />
    <path d="M1.6 19.2C1.6 16.7 3 15.2 4.9 15.2c.7 0 1.3.2 1.9.5" />
    <circle cx="19.1" cy="12" r="1.8" />
    <path d="M22.4 19.2C22.4 16.7 21 15.2 19.1 15.2c-.7 0-1.3.2-1.9.5" />
    {/* Shared base */}
    <path d="M1.8 21.7h20.4" opacity="0.55" />
    <path d="M9.2 21.7h5.6" />
  </g>
  ),
  // Academic and scientific excellence: graduation cap over an open book with a rising beam between them
  growth: (
  <g key="growth">
    {/* Graduation cap */}
    <path d="M12 1.8L21.6 6.4L12 11L2.4 6.4Z" fill="currentColor" fillOpacity="0.18" />
    <path d="M6.4 8.8V12.2C6.4 13.5 8.9 14.6 12 14.6S17.6 13.5 17.6 12.2V8.8" />
    <path d="M21.6 6.4V11.4" />
    <circle cx="21.6" cy="12.1" r="0.7" fill="currentColor" />
    {/* Open book */}
    <path d="M2.4 17C5.4 15.9 8.8 16.1 12 18.1C15.2 16.1 18.6 15.9 21.6 17V21.6C18.6 20.5 15.2 20.7 12 22.7C8.8 20.7 5.4 20.5 2.4 21.6Z" fill="currentColor" fillOpacity="0.15" />
    <path d="M12 18.3V22.5" />
    <path d="M4.6 18.7c1.4-.2 2.7 0 3.9.6M4.6 20.4c1.4-.2 2.7 0 3.9.6M19.4 18.7c-1.4-.2-2.7 0-3.9.6M19.4 20.4c-1.4-.2-2.7 0-3.9.6" opacity="0.55" />
  </g>
  ),
};

export default function Goals() {
  return (
    <section
      id="goals"
      className="sec goals"
      data-theme="base"
      style={{ "--prev-bg": "var(--bg-deep)" }}
      aria-labelledby="goals-title"
    >
      <div className="sec__inner">
        <SectionHead
          id="goals-title"
          className="goals__head"
          title="الأهداف العامة للمركز"
          lead="ستة أهداف تحكم كل ما نقدمه."
        />

        <ol className="goals__goals" aria-label="أهدافنا">
          {GOALS.map((g, i) => (
            <li
              key={g.icon}
              className="goals__goal"
              data-reveal
              style={{ "--i": i + 2 }}
            >
              <span className="goals__icon">
                {GOAL_ART[g.icon] ? (
                  <svg
                    className="goals__art"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {GOAL_ART[g.icon]}
                  </svg>
                ) : (
                  <Icon name={g.icon} />
                )}
              </span>

              <h3 className="goals__label">
                <span className="goals__label-full">{g.label}</span>
                <span className="goals__label-short">{g.short || g.label}</span>
              </h3>
              <span className="goals__orn" aria-hidden="true" />
              <p>{g.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
