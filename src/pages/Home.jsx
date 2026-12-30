import { useEffect, useRef, useState } from "react";
import useReveal from "../hooks/useReveal";
import { NAV_ITEMS, NAV_CTA } from "../data/nav-items";
import Icon from "../components/shared/Icon";
import NavInk from "../components/shared/NavInk";
import Wordmark from "../components/shared/Wordmark";
import { Offer } from "../components/audience/Audience";
import About from "../components/about/About";
import Tracks from "../components/tracks/Tracks";
import ThanksTree from "../components/thanks/ThanksTree";
import Contact from "../components/contact/Contact";
import Gallery from "../components/gallery/Gallery";
import { getContactInfo } from "../config/contactInfo";
import Hero from "../components/hero/Hero";
import Lightbox from "../components/gallery/Lightbox";
import "../components/gallery/Lightbox.css";
import groupPhoto from "../assets/hero/group.webp";
import "./Home.css";

/**
 * Renders the moon phase as a geometrically precise SVG
 * phase: 0 = crisp crescent  |  0.5 = half moon  |  1 = full moon
 */
function MoonPhase({ phase }) {
  const SIZE = 24;
  const R = 9.5;
  const cx = SIZE / 2;
  const cy = SIZE / 2;
  const topY = cy - R;
  const botY = cy + R;

  // Full moon
  if (phase >= 0.96) {
    return (
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true" className="moon-svg">
        <circle cx={cx} cy={cy} r={R} fill="currentColor" />
      </svg>
    );
  }

  // Illuminated width at equator (from 3.2px crescent to 19px full moon)
  const w = 3.2 + (2 * R - 3.2) * phase;

  let terminator;
  if (w <= R) {
    // Crescent: terminator curves right (sweep=0) for clear thickness
    const rx = Math.max(0.5, R - w);
    terminator = `A ${rx.toFixed(2)} ${R} 0 0 0 ${cx} ${topY}`;
  } else {
    // Gibbous: terminator curves left (sweep=1)
    const rx = Math.max(0.5, w - R);
    terminator = `A ${rx.toFixed(2)} ${R} 0 0 1 ${cx} ${topY}`;
  }

  // Right outer arc (sweep=1) then phase terminator
  const d = [
    `M ${cx} ${topY}`,
    `A ${R} ${R} 0 0 1 ${cx} ${botY}`,
    terminator,
    "Z",
  ].join(" ");

  return (
    <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true" className="moon-svg">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

/**
 * Single home page: scrolling journey
 * Hero -> About -> Program Tracks -> What We Offer -> Days of Asil -> Thanks Board -> Contact Us
 */

const GROUP = [{ src: groupPhoto, title: "طلاب أصيل", date: "" }];

const SECTIONS = [
  { id: "place", theme: "base", label: "المكان" },
  { id: "about", theme: "base", label: "من نحن" },
  { id: "tracks", theme: "base", label: "مسارات البرنامج" },
  { id: "offer", theme: "base", label: "ماذا نقدم" },
  { id: "gallery", theme: "base", label: "من أيام أصيل" },
  { id: "thanks", theme: "base", label: "لوحة أصيل" },
  { id: "contact", theme: "base", label: "تواصل" },
];

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

/** Tracks which section is currently crossing the middle of the viewport */
function useJourney() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(SECTIONS.findIndex((s) => s.id === e.target.id));
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return active;
}

/**
 * forms: Google Form links
 *   forms.thanks -> submit a thank-you note on the Asil board
 * (No on-site registration: visitors reach out via the "Contact Us" section)
 */
export default function Home({ introActive = false, forms = { thanks: "#" } }) {
  const homeRef = useRef(null);
  const groupRef = useRef(null);
  const [groupOpen, setGroupOpen] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const contact = getContactInfo();
  const active = useJourney();
  useReveal(homeRef);

  // Actual header height so each section fills the remaining viewport exactly
  useEffect(() => {
    const bar = homeRef.current?.querySelector(".topbar");
    if (!bar || !("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(() => {
      homeRef.current?.style.setProperty("--top-h", `${bar.offsetHeight}px`);
    });
    ro.observe(bar);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    document.title = "أصيل";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "أصيل مكان للطلاب في حمص، يعمّق فهم الطالب بواقعه المعاصر، ويرسّخ انتماءه لحضارة الأمة، ويبني شخصيته بناءً متوازناً. التميز الجامعي للطلبة الجامعيين.",
      );
    }
  }, []);

  useEffect(() => {
    const handleHash = () => {
      const h = window.location.hash.replace(/^#/, "");
      if (h && h !== "main-content") {
        const el = document.getElementById(h);
        if (el) {
          el.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
          });
        }
      }
    };

    // Scroll to the linked hash section on initial load
    if (window.location.hash) {
      setTimeout(handleHash, 100);
    }

    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const scrollTo = (id) => (e) => {
    e?.preventDefault();
    setMenuOpen(false);
    // Update browser URL so visitors can share a specific section
    if (window.history.pushState) {
      window.history.pushState(null, "", `#${id}`);
    } else {
      window.location.hash = id;
    }
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  // Lock page scroll and close drawer on Esc when mobile menu is open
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

  return (
    <div
      className={`home${introActive ? " home--intro" : ""}`}
      ref={homeRef}
      dir="rtl"
      lang="ar"
      data-theme={SECTIONS[active].theme}
    >

      {/* ===== Header (adapts to current section) ===== */}
      <header className="topbar">
        <a
          className="topbar__brand"
          href="#place"
          onClick={scrollTo("place")}
          aria-label="أصيل — أعلى الصفحة"
        >
          <Wordmark />
        </a>

        <div
          className={`topbar__backdrop${menuOpen ? " is-open" : ""}`}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />

        <nav
          id="main-nav"
          className={`topbar__nav${menuOpen ? " is-open" : ""}`}
          aria-label="التنقل الرئيسي"
        >
          <div className="drawer__head" aria-hidden="true">
            <Wordmark />
          </div>
          {NAV_ITEMS.map((n, idx) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={scrollTo(n.id)}
              className="topbar__link"
              data-id={n.id}
              data-current={SECTIONS[active].id === n.id || undefined}
              style={{ "--d": idx }}
            >
              {n.label}
            </a>
          ))}
          <a
            href={`#${NAV_CTA.id}`}
            onClick={scrollTo(NAV_CTA.id)}
            className="topbar__cta"
            style={{ "--d": NAV_ITEMS.length }}
          >
            {NAV_CTA.label}
          </a>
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
          <NavInk activeId={SECTIONS[active].id} />
        </nav>

        <button
          type="button"
          className="topbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
      </header>

      {/* ===== Side journey rail ===== */}
      <nav className="rail" aria-label="محطات الصفحة">
        <ol className="rail__list">
          {SECTIONS.map((s, i) => {
            /*
             * phase: 0 (crisp crescent) -> 1 (full moon)
             * lit: 1 = lit (visited or active) | 0 = dim
             */
            const phase = i / (SECTIONS.length - 1);
            const lit   = i <= active ? "1" : "0";
            return (
              <li key={s.id} className="rail__item">
                <a
                  href={`#${s.id}`}
                  onClick={scrollTo(s.id)}
                  className="rail__dot"
                  data-active={i === active || undefined}
                  aria-label={s.label}
                  aria-current={i === active ? "true" : undefined}
                  style={{ "--phase": phase.toFixed(3), "--lit": lit }}
                >
                  <MoonPhase phase={phase} />
                </a>
                {i < SECTIONS.length - 1 && (
                  <div
                    className="rail__line"
                    data-lit={i < active ? "true" : undefined}
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {/* ===== Main content ===== */}
      <main id="main-content" tabIndex="-1">
        {/* ===== 1) Hero section ===== */}
        <Hero
          onPhoto={() => setGroupOpen(0)}
          photoRef={groupRef}
          intro={introActive}
        />

        {/* ===== 2) About — intro with vision and values cards ===== */}
        <About />

        {/* Program tracks (University Excellence) — replaces general goals */}
        <Tracks />

        {/* ===== 3) What we offer — scholarship benefits ===== */}
        <Offer />

        {/* Days of Asil — activity photos */}
        <Gallery />

        {/* ===== 4) Asil Board — thanks tree loaded from Google Sheet ===== */}
        <ThanksTree formUrl={forms.thanks} />

        {/* ===== 6) Contact Us — form + phone, hours, and location ===== */}
        <Contact />
      </main>

      <Lightbox
        photos={GROUP}
        index={groupOpen}
        onIndex={setGroupOpen}
        getThumb={() => groupRef.current}
      />

      <footer className="site-foot" role="contentinfo">
        <div className="site-foot__grid">
          <div className="site-foot__about">
            <a className="site-foot__brand" href="#place" onClick={scrollTo("place")}>
              أصيل
            </a>
            <p>
              مساحة تربوية وثقافية للطلاب، نبني فيها فكراً أصيلاً وشخصية متوازنة.
            </p>
            {(contact.hours?.length > 0 || contact.address) && (
              <ul className="site-foot__info" aria-label="الدوام والعنوان">
                {contact.hours?.length > 0 && (
                  <li>
                    <Icon name="clock" />
                    <div>
                      <b>أوقات الدوام</b>
                      {contact.hours.map((h) => (
                        <span key={h.days}>
                          {h.days}: {h.time}
                        </span>
                      ))}
                    </div>
                  </li>
                )}
                {contact.address && (
                  <li>
                    <Icon name="pin" />
                    <div>
                      <b>العنوان</b>
                      {contact.mapUrl ? (
                        <a
                          href={contact.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {contact.address}
                        </a>
                      ) : (
                        <span>{contact.address}</span>
                      )}
                    </div>
                  </li>
                )}
              </ul>
            )}
          </div>

          <nav className="site-foot__nav" aria-label="روابط التذييل">
            <h2>روابط الموقع</h2>
            <div className="site-foot__links">
              {NAV_ITEMS.map((item) => (
                <a key={item.id} href={`#${item.id}`} onClick={scrollTo(item.id)}>
                  {item.label}
                </a>
              ))}
              <a href="#contact" onClick={scrollTo("contact")}>
                تواصل معنا
              </a>
            </div>
          </nav>

          <div className="site-foot__social site-foot__contact">
            <h2>تواصل معنا</h2>
            <div className="site-foot__socials" aria-label="وسائل الاتصال">
              {contact.phone && (
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="site-foot__social-link"
                  aria-label="اتصل معنا"
                >
                  <Icon name="phone" />
                  <span>اتصل معنا</span>
                </a>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="site-foot__social-link"
                  aria-label="البريد الإلكتروني"
                >
                  <Icon name="mail" />
                  <span>البريد</span>
                </a>
              )}
              {contact.whatsapp && (
                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="site-foot__social-link"
                  aria-label="واتساب"
                >
                  <Icon name="whatsapp" />
                  <span>واتساب</span>
                </a>
              )}
              {contact.mapUrl && (
                <a
                  href={contact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-foot__social-link"
                  aria-label="الموقع على الخريطة"
                >
                  <Icon name="pin" />
                  <span>الموقع</span>
                </a>
              )}
            </div>
          </div>

          <div className="site-foot__social site-foot__follow">
            <h2>تابعنا</h2>
            <div className="site-foot__socials" aria-label="حسابات التواصل الاجتماعي">
              {[
                [
                  "instagram",
                  "إنستغرام",
                  "https://www.instagram.com/asilclub.official?bqrl=MXJiM2dnbThid25rOQ==",
                ],
                ["facebook", "فيسبوك", "https://www.facebook.com/share/1HpZs8uZqM/"],
              ].map(([icon, label, href]) => (
                <a
                  key={icon}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="site-foot__social-link"
                  aria-label={label}
                >
                  <Icon name={icon} />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="site-foot__bottom">
          <small>© أصيل — جميع الحقوق محفوظة</small>
          <a
            href="https://t.me/Sami_Tulaimat"
            target="_blank"
            rel="noreferrer"
          >
            created by sami tolaimat
          </a>
        </div>
      </footer>
    </div>
  );
}
