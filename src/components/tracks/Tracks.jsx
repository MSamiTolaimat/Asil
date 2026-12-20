import SectionHead from "../shared/SectionHead";
import TrackEmblem from "../shared/TrackEmblem";
import { AUDIENCES } from "../../data/audience-data";
import "../goals/Goals.css";
import "./Tracks.css";

/**
 * مسارات برنامج التميز الجامعي: تحلّ محلّ «الأهداف العامة للمركز» بنفس تصميمها
 * (عنوان في المنتصف ثم بطاقات بصفّين، كل بطاقة: أيقونة، عنوان، فاصل زخرفي).
 * النصوص من AUDIENCES.youth.tracks في audience-data.js.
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
