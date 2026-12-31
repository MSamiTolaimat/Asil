import { useState } from "react";
import { CONTACT_FORM_ENDPOINT } from "../../config/config";
import { getContactInfo } from "../../config/contactInfo";
import { ArchPattern } from "../shared/ArchMotif";
import Icon from "../shared/Icon";
import SectionHead from "../shared/SectionHead";
import "./Contact.css";

const TOPICS = ["استفسار", "اقتراح", "ملاحظة"];
const MAX_MESSAGE = 600;
const INITIAL = { name: "", contact: "", message: "" };

/* ---------- Icons ---------- */
function Svg({ children, className = "ct-icon" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
const PhoneIcon = () => (
  <Svg>
    <path
      d="M5.2 3.5h2.5a1 1 0 0 1 .94.65l1.37 3.62a1 1 0 0 1-.27 1.1L8.1 10.3a11 11 0 0 0 5.6 5.6l1.43-1.64a1 1 0 0 1 1.1-.27l3.62 1.37a1 1 0 0 1 .65.94v2.5a1.7 1.7 0 0 1-1.8 1.7A16.3 16.3 0 0 1 3.5 5.3a1.7 1.7 0 0 1 1.7-1.8Z"
      fill="currentColor"
      fillOpacity=".12"
    />
    <path d="M14.5 4a6.1 6.1 0 0 1 5.5 5.5M14.5 7.4a2.7 2.7 0 0 1 2.1 2.1" />
  </Svg>
);
const MailIcon = () => (
  <Svg>
    <rect x="3" y="5.25" width="18" height="13.5" rx="2.25" fill="currentColor" fillOpacity=".12" />
    <path d="m3.7 7.4 7.25 5.37a1.75 1.75 0 0 0 2.1 0L20.3 7.4M4.6 16.65l3.65-3.1m11.15 3.1-3.65-3.1" />
  </Svg>
);
const PinIcon = () => (
  <Svg>
    <path
      d="M12 19.8s-6.75-5.8-6.75-10.05a6.75 6.75 0 0 1 13.5 0C18.75 14 12 19.8 12 19.8Z"
      fill="currentColor"
      fillOpacity=".12"
    />
    <circle cx="12" cy="9.75" r="2.35" />
    <path d="M6.5 21h2.25m6.5 0h2.25" opacity=".75" />
  </Svg>
);
const ClockIcon = () => (
  <Svg>
    <circle cx="12" cy="12" r="8.75" fill="currentColor" fillOpacity=".12" />
    <path d="M12 8.45v3.7l2.5 1.6M7.1 12h.85m8.1 0h.85M12 6.6v.35m0 9.1v.85" />
  </Svg>
);
const SendIcon = () => (
  <Svg>
    <path d="m21 3-5.75 18L11 13l-8-4.25L21 3Z" />
    <path d="m11 13 5-5" />
  </Svg>
);
const CheckIcon = () => (
  <Svg className="ct-icon ct-icon--lg">
    <path d="m5.75 12.25 4.1 4.1 8.4-8.6" strokeWidth="2" />
  </Svg>
);

/* ---------- Validation ---------- */
function validate(field, value) {
  const v = (value || "").trim();
  if (field === "name") {
    if (!v) return "يرجى إدخال اسمك الكريم.";
    if (v.length < 2) return "الاسم يجب أن يتكون من حرفين على الأقل.";
    return "";
  }
  if (field === "contact") {
    if (!v) return "يرجى إدخال بريد إلكتروني صحيح";
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (!isEmail) return "يرجى إدخال بريد إلكتروني صحيح";
    return "";
  }
  if (field === "message") {
    if (!v) return "يرجى كتابة نص رسالتك.";
    if (v.length < 5) return "نص الرسالة قصير جداً (٥ أحرف على الأقل).";
    return "";
  }
  return "";
}

/* ---------- Info row (icon + small label + value) ---------- */
function Row({ icon, label, children }) {
  return (
    <li className="ct-item">
      <span className="ct-item__icon">{icon}</span>
      <div className="ct-item__body">
        <span className="ct-item__label">{label}</span>
        {children}
      </div>
    </li>
  );
}

/**
 * Contact section: fits one desktop viewport.
 * Two columns: form card (inquiry / suggestion / feedback) and an info card containing
 * phone, email, hours, address, and a map panel. Mobile shows quick action buttons.
 * This form is not used for membership applications or registration.
 */
export default function Contact() {
  const info = getContactInfo();

  const [values, setValues] = useState(INITIAL);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [via, setVia] = useState("endpoint"); // endpoint | whatsapp | mailto
  const [mapOn, setMapOn] = useState(false); // Enable embedded map on click so it does not hijack scrolling

  const handleChange = (k) => (e) => {
    const val = e.target.value;
    setValues((v) => ({ ...v, [k]: val }));
    if (touched[k]) setErrors((prev) => ({ ...prev, [k]: validate(k, val) }));
  };
  const handleBlur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((prev) => ({ ...prev, [k]: validate(k, values[k]) }));
  };

  const text = `السلام عليكم، أنا ${values.name.trim()}${
    values.contact.trim() ? ` (${values.contact.trim()})` : ""
  }.\n[${topic}]\n${values.message.trim()}`;

  // Submission mode: backend endpoint, WhatsApp, or email
  const mode = CONTACT_FORM_ENDPOINT
    ? "endpoint"
    : info.whatsapp
      ? "whatsapp"
      : info.email
        ? "mailto"
        : "none";
  const submitLabel =
    status === "sending"
      ? "جارٍ الإرسال…"
      : mode === "whatsapp"
        ? "إرسال عبر واتساب"
        : mode === "mailto"
          ? "إرسال عبر البريد"
          : "إرسال";

  const reset = () => {
    setValues(INITIAL);
    setErrors({});
    setTouched({});
    setTopic(TOPICS[0]);
    setStatus("idle");
  };

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;

    const newErrors = {
      name: validate("name", values.name),
      contact: validate("contact", values.contact),
      message: validate("message", values.message),
    };
    setTouched({ name: true, contact: true, message: true });
    setErrors(newErrors);

    const firstInvalid = ["name", "contact", "message"].find(
      (k) => newErrors[k],
    );
    if (firstInvalid) {
      document.getElementById(`ct-${firstInvalid}`)?.focus();
      return;
    }

    if (mode === "endpoint") {
      setStatus("sending");
      try {
        const res = await fetch(CONTACT_FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: values.name.trim(),
            contact: values.contact.trim(),
            topic,
            message: values.message.trim(),
          }),
        });
        if (!res.ok) throw new Error("bad status");
        setVia("endpoint");
        setStatus("sent");
      } catch {
        setStatus("error");
      }
      return;
    }

    // Without a backend endpoint, open WhatsApp or email with a prefilled message
    if (mode === "whatsapp") {
      window.open(
        `https://wa.me/${info.whatsapp}?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener,noreferrer",
      );
      setVia("whatsapp");
      setStatus("sent");
    } else if (mode === "mailto") {
      window.location.href = `mailto:${info.email}?subject=${encodeURIComponent(
        `${topic} — رسالة من موقع أصيل`,
      )}&body=${encodeURIComponent(text)}`;
      setVia("mailto");
      setStatus("sent");
    } else {
      setStatus("error");
    }
  }

  const hasHours = info.hours?.length > 0;
  const hasCall = info.phone || info.whatsapp;
  const field = (k) => (touched[k] && errors[k] ? " has-error" : "");

  const hasMapBlock = info.mapEmbedUrl || info.mapUrl || info.address;
  const hasInfo = hasCall || info.email || hasHours || info.address;

  return (
    <section
      id="contact"
      className="sec contact"
      data-theme="base"
      style={{ "--prev-bg": "var(--bg-deep)" }}
      aria-labelledby="contact-title"
    >
      <ArchPattern id="contact-arch" className="ct-pattern" variant="round" />

      <div className="sec__inner ct-inner">
        <SectionHead
          id="contact-title"
          className="ct-head"
          title="تواصل معنا"
          lead={
            <>
              <span className="ct-lead-full">
                لأي سؤال أو اقتراح، اكتب لنا أو مرّ علينا في المكان. يسعدنا أن
                نسمع منك.
              </span>
              <span className="ct-lead-phone">
                اكتبوا لنا أو شرفونا بالزيارة؛ فلكل سؤالٍ إجابة، ولكل فكرةٍ
                مكانٌ يرحّب بها
              </span>
            </>
          }
        />

        <div className="ct-grid">
          {/* ===== Form ===== */}
          <div className="ct-formwrap" data-reveal style={{ "--i": 3 }}>
            {status === "sent" ? (
              <div className="ct-card ct-done" role="status">
                <span className="ct-done__check">
                  <CheckIcon />
                </span>
                <h3>{via === "endpoint" ? "وصلتنا رسالتك" : "رسالتك جاهزة"}</h3>
                <p>
                  {via === "endpoint" &&
                    "شكراً لك. سنقرأ رسالتك ونرد عليك قريباً بإذن الله."}
                  {via === "whatsapp" &&
                    "فتحنا لك واتساب برسالة جاهزة، اضغط «إرسال» هناك لتصلنا."}
                  {via === "mailto" &&
                    "فتحنا لك برنامج البريد برسالة جاهزة، اضغط «إرسال» هناك لتصلنا."}
                </p>
                <button
                  type="button"
                  className="btn-ghost ct-done__again"
                  onClick={reset}
                >
                  رسالة أخرى
                </button>
              </div>
            ) : (
              <form className="ct-card ct-form" onSubmit={onSubmit} noValidate>
                <div
                  className="ct-topics"
                  role="radiogroup"
                  aria-label="موضوع الرسالة"
                >
                  {TOPICS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      role="radio"
                      aria-checked={topic === t}
                      className="ct-topic"
                      onClick={() => setTopic(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="ct-row">
                  <label
                    className={`ct-field${field("name")}`}
                    htmlFor="ct-name"
                  >
                    <span className="ct-field__label">الاسم</span>
                    <input
                      id="ct-name"
                      type="text"
                      name="name"
                      required
                      maxLength={60}
                      autoComplete="name"
                      value={values.name}
                      onChange={handleChange("name")}
                      onBlur={handleBlur("name")}
                      aria-invalid={touched.name && !!errors.name}
                      aria-describedby={
                        touched.name && errors.name
                          ? "ct-name-error"
                          : undefined
                      }
                    />
                    {touched.name && errors.name && (
                      <span
                        id="ct-name-error"
                        className="ct-field__error"
                        role="alert"
                      >
                        {errors.name}
                      </span>
                    )}
                  </label>

                  <label
                    className={`ct-field${field("contact")}`}
                    htmlFor="ct-contact"
                  >
                    <span className="ct-field__label">البريد الإلكتروني</span>
                    <input
                      id="ct-contact"
                      type="text"
                      name="contact"
                      required
                      maxLength={80}
                      autoComplete="off"
                      inputMode="email"
                      dir="auto"
                      placeholder="name@mail.com"
                      value={values.contact}
                      onChange={handleChange("contact")}
                      onBlur={handleBlur("contact")}
                      aria-invalid={touched.contact && !!errors.contact}
                      aria-describedby={
                        touched.contact && errors.contact
                          ? "ct-contact-error"
                          : undefined
                      }
                    />
                    {touched.contact && errors.contact && (
                      <span
                        id="ct-contact-error"
                        className="ct-field__error"
                        role="alert"
                      >
                        {errors.contact}
                      </span>
                    )}
                  </label>
                </div>

                <label
                  className={`ct-field${field("message")}`}
                  htmlFor="ct-message"
                >
                  <span className="ct-field__label">رسالتك</span>
                  <textarea
                    id="ct-message"
                    name="message"
                    required
                    rows={4}
                    maxLength={MAX_MESSAGE}
                    value={values.message}
                    onChange={handleChange("message")}
                    onBlur={handleBlur("message")}
                    aria-invalid={touched.message && !!errors.message}
                    aria-describedby={
                      touched.message && errors.message
                        ? "ct-message-error"
                        : undefined
                    }
                  />
                  <small className="ct-count" aria-hidden="true">
                    {values.message.length} / {MAX_MESSAGE}
                  </small>
                  {touched.message && errors.message && (
                    <span
                      id="ct-message-error"
                      className="ct-field__error"
                      role="alert"
                    >
                      {errors.message}
                    </span>
                  )}
                </label>

                <button
                  type="submit"
                  className="btn-primary ct-submit"
                  disabled={status === "sending"}
                >
                  {mode === "whatsapp" ? <Icon name="whatsapp" /> : mode === "mailto" ? <MailIcon /> : <SendIcon />}
                  {submitLabel}
                </button>

                <p
                  className="ct-status"
                  role="status"
                  aria-live="polite"
                  data-state={status}
                >
                  {status === "error" &&
                    "تعذّر الإرسال الآن. جرّب الاتصال بنا مباشرة."}
                </p>
              </form>
            )}
          </div>

          {/* ===== Info: single card with map panel underneath ===== */}
          {hasInfo && (
            <aside
              className="ct-card ct-info"
              data-reveal
              style={{ "--i": 4 }}
              aria-label="معلومات التواصل"
            >
              <ul className="ct-list">
                {hasCall && (
                  <Row icon={<PhoneIcon />} label="اتصل بنا">
                    {info.phone && (
                      <a
                        href={`tel:${info.phone.replace(/\s/g, "")}`}
                        dir="ltr"
                        className="ct-link"
                      >
                        {info.phone}
                      </a>
                    )}
                  </Row>
                )}

                {info.email && (
                  <Row icon={<MailIcon />} label="البريد">
                    <a
                      href={`mailto:${info.email}`}
                      dir="ltr"
                      className="ct-link"
                    >
                      {info.email}
                    </a>
                  </Row>
                )}

                {hasHours && (
                  <Row icon={<ClockIcon />} label="أوقات الدوام">
                    <ul className="ct-hours">
                      {info.hours.map((h) => (
                        <li key={h.days}>
                          <span>{h.days}</span>
                          <b>{h.time}</b>
                        </li>
                      ))}
                    </ul>
                  </Row>
                )}

                {info.address && (
                  <Row icon={<PinIcon />} label="العنوان">
                    <span className="ct-value">{info.address}</span>
                    {/* Shown only on short screens where the map panel is hidden */}
                    {info.mapUrl && (
                      <a
                        href={info.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ct-link ct-link--sub ct-maplink"
                      >
                        افتح الخريطة
                      </a>
                    )}
                  </Row>
                )}
              </ul>

              {hasMapBlock &&
                (info.mapEmbedUrl ? (
                  <div className="ct-map ct-map--embed">
                    <iframe
                      title="موقع أصيل على الخريطة"
                      src={info.mapEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      tabIndex={-1}
                    />
                    {info.mapUrl && (
                      <a
                        href={info.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ct-map__overlay"
                        aria-label="افتح موقع أصيل على خرائط Google"
                      />
                    )}
                  </div>
                ) : (
                  <a
                    href={info.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ct-map ct-map--link"
                    aria-label="افتح موقع أصيل على خرائط Google"
                  >
                    <ArchPattern
                      id="ct-map-arch"
                      className="ct-map__pattern"
                      variant="round"
                    />
                    <span className="ct-map__pin">
                      <PinIcon />
                      <span className="ct-map__caption">
                        الموقع على الخريطة
                      </span>
                    </span>
                    <span className="ct-map__open">افتح الخريطة</span>
                  </a>
                ))}
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
