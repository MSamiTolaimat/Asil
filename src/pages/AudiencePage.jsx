import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/shared/Icon";
import Wordmark from "../components/shared/Wordmark";
import TrackEmblem from "../components/shared/TrackEmblem";
import { AUDIENCES } from "../data/audience-data";
import { Gallery } from "../components/audience/Audience";
import useReveal from "../hooks/useReveal";
import { NAV_ITEMS, NAV_CTA } from "../data/nav-items";
import { getContactInfo } from "../config/contactInfo";
import Stats from "../components/stats/Stats";
import "./Home.css";
import "../components/audience/Audience.css";
import "./AudiencePage.css";

/**
 * Standalone section page (/youth) with its own route and custom titles
 */

const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export default function AudiencePage({ audience }) {
  const data = AUDIENCES[audience];
  const ref = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const contact = getContactInfo();
  useReveal(ref);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    const prev = document.title;
    document.title = `${data.name} — ${data.title} | أصيل`;

    // Update page description for sharing and SEO
    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute("content");
    if (metaDesc && data.lead) {
      metaDesc.setAttribute("content", `${data.name}: ${data.lead}`);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    const prevOg = ogTitle?.getAttribute("content");
    if (ogTitle) {
      ogTitle.setAttribute("content", `${data.name} — أصيل`);
    }

    window.scrollTo({ top: 0, behavior: "instant" });

    return () => {
      document.title = prev;
      if (metaDesc && prevDesc) metaDesc.setAttribute("content", prevDesc);
      if (ogTitle && prevOg) ogTitle.setAttribute("content", prevOg);
    };
  }, [data.name, data.title, data.lead]);

  const goTo = (id) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
  };


  return (
    <div className="ap" ref={ref} dir="rtl" lang="ar" data-theme={data.theme || audience}>

      {/* ===== Header ===== */}
      <header className="topbar">
        <Link className="topbar__brand" to="/" aria-label="أصيل — الصفحة الرئيسية">
          <Wordmark />
        </Link>

        <div
          className={`topbar__backdrop${menuOpen ? " is-open" : ""}`}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />

        <nav id="ap-nav" className={`topbar__nav${menuOpen ? " is-open" : ""}`} aria-label="التنقل">
          <div className="drawer__head" aria-hidden="true">
            <Wordmark />
          </div>
          {NAV_ITEMS.map((n, idx) => (
            <Link
              key={n.id}
              to={`/#${n.id}`}
              className="topbar__link"
              style={{ "--d": idx }}
              onClick={() => setMenuOpen(false)}
            >
              {n.label}
            </Link>
          ))}
          <Link
            to={`/#${NAV_CTA.id}`}
            className="topbar__cta"
            style={{ "--d": NAV_ITEMS.length }}
            onClick={() => setMenuOpen(false)}
          >
            {NAV_CTA.label}
          </Link>
          <div className="drawer__socials" aria-label="روابط سريعة">
            {contact.phone && (
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                aria-label="اتصل معنا"
              >
                <Icon name="phone" />
              </a>
            )}
            {contact.whatsapp && (
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="واتساب"
              >
                <Icon name="whatsapp" />
              </a>
            )}
            {contact.mapUrl && (
              <a
                href={contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="الموقع على الخريطة"
              >
                <Icon name="pin" />
              </a>
            )}
            <a
              href="https://www.instagram.com/asilclub.official?bqrl=MXJiM2dnbThid25rOQ=="
              target="_blank"
              rel="noreferrer"
              aria-label="إنستغرام"
            >
              <Icon name="instagram" />
            </a>
            <a
              href="https://www.facebook.com/share/1HpZs8uZqM/"
              target="_blank"
              rel="noreferrer"
              aria-label="فيسبوك"
            >
              <Icon name="facebook" />
            </a>
          </div>
        </nav>

        <button
          type="button"
          className="topbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="ap-nav"
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
      </header>

      {/* ===== Main content ===== */}
      <main id="main-content" tabIndex="-1">
        {/* ===== Hero ===== */}
        <section className="sec ap-hero" aria-labelledby="ap-title">
        <div className="ap-hero__glow" aria-hidden="true" />
        <div className="sec__inner ap-hero__inner">
          <div className="ap-hero__copy">
            <h1 id="ap-title" className="ap-hero__title rise" style={{ "--i": 1 }}>
              {data.title} <span>{data.titleAccent}</span>
            </h1>
            <p className="sec__lead rise" style={{ "--i": 2 }}>
              {data.lead}
            </p>

            <div className="hero__actions rise" style={{ "--i": 4 }}>
              <a className="btn-ghost" href="#week" onClick={goTo("week")}>
                جدول الأسبوع
              </a>
              <Link className="btn-primary" to="/#contact">
                تواصل معنا
              </Link>
            </div>
          </div>

          <figure className="ap-hero__visual rise" style={{ "--i": 2 }}>
            {data.heroImage ? (
              <img src={data.heroImage} alt={data.heroCaption} />
            ) : (
              <span className="ap-hero__ph" aria-hidden="true">
                {data.heroEmblem ? <TrackEmblem name={data.icon} /> : <Icon name={data.icon} />}
              </span>
            )}
            <figcaption>{data.heroCaption}</figcaption>
          </figure>
        </div>
      </section>

      {/* ===== Stats (matches home page stats layout) ===== */}
      <Stats
        id="ap-stats"
        items={data.stats}
        label={`${data.name} بالأرقام`}
        theme={null}
      />

      {/* ===== What we offer ===== */}
      <section id="what" className="sec ap-sec ap-sec--alt" aria-labelledby="what-title">
        <div className="sec__inner">
          <header className="sec__head">
            <h2 id="what-title" className="sec__title" data-reveal style={{ "--i": 1 }}>
              {data.tracksHead.title} <span>{data.tracksHead.accent}</span>
            </h2>
          </header>
          <div className="cols" data-count={data.tracks.length}>
            {data.tracks.map((p, i) => (
              <div key={p.id} className="col" data-reveal style={{ "--i": i }}>
                <span className="col__icon"><TrackEmblem name={p.icon} /></span>
                <h5>{p.title}</h5>
                {p.text && <p className="col__text">{p.text}</p>}
                <ul>
                  {p.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Journey (Falcons only; removed from University Excellence and Role Model) ===== */}
      {data.journey && (
      <section id="path" className="sec ap-sec" aria-labelledby="path-title">
        <div className="sec__inner">
          <header className="sec__head">
            <h2 id="path-title" className="sec__title" data-reveal style={{ "--i": 1 }}>
              {data.journeyTitle}
            </h2>
          </header>
          <ol className="journey">
            {data.journey.map((s, i) => (
              <li key={s.title} className="journey__step" style={{ "--n": i }} data-reveal>
                <div className="journey__card">
                  <span className="journey__icon"><TrackEmblem name={s.icon} /></span>
                  <h5>{s.title}</h5>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      )}

      {/* ===== Gallery ===== */}
      <section id="gallery" className="sec ap-sec ap-sec--alt" aria-labelledby="gallery-title">
        <div className="sec__inner">
          <header className="sec__head">
            <h2 id="gallery-title" className="sec__title" data-reveal style={{ "--i": 1 }}>
              لقطات <span>من المكان</span>
            </h2>
          </header>
          <div data-reveal><Gallery items={data.gallery} /></div>
        </div>
      </section>

      {/* ===== Closing CTA ===== */}
      <section className="sec ap-sec ap-sec--alt ap-join" aria-label="التواصل">
        <div className="sec__inner ap-join__inner">
          <div className="detail__cta" data-reveal style={{ "--i": 2 }}>
            <Link className="detail__join" to="/#contact">
              تواصل معنا
            </Link>
          </div>
        </div>
      </section>
      </main>
    </div>
  );
}
