import SectionHead from "../shared/SectionHead";
import TrackEmblem from "../shared/TrackEmblem";
import { AUDIENCES } from "../../data/audience-data";
import "../goals/Goals.css";
import "./Tracks.css";

/**
 * University Excellence Program tracks: replaces "General Goals" with the same layout
 * (centered heading, then cards in two rows; each card has an icon, title, and decorative divider).
 * Content comes from AUDIENCES.youth.tracks in audience-data.js.
 */
export default function Tracks() {
  const { tracks, tracksHead } = AUDIENCES.youth;

  return (
    <section
      id="tracks"
      className="sec goals tracks"
      data-theme="base"
      style={{ "--prev-bg": "var(--bg-deep)" }}
      aria-labelledby="tracks-title"
    >
      <div className="sec__inner">
        <SectionHead
          id="tracks-title"
          className="goals__head"
          title={`${tracksHead.title} ${tracksHead.accent}`}
          lead="ستة مسارات تغذّي الفكر والإيمان والمهارة."
        />

        <ol className="goals__goals" aria-label="مسارات البرنامج">
          {tracks.map((t, i) => (
            <li
              key={t.id}
              className="goals__goal"
              data-reveal
              style={{ "--i": i + 2 }}
            >
              <span className="goals__icon">
                <TrackEmblem name={t.icon} />
              </span>
              <h3 className="goals__label">
                <span className="goals__label-full">{t.title}</span>
                <span className="goals__label-short">{t.title}</span>
              </h3>
              <span className="goals__orn" aria-hidden="true" />
              <ul className="tracks__list">
                {t.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
