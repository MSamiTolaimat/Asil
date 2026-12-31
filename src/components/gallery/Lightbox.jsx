import { useEffect, useRef, useState } from "react";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Start frame: aligns the enlarged image with its thumbnail (matching object-fit: cover cropping) */
function fromThumb(img, thumb) {
  const a = thumb?.getBoundingClientRect();
  const b = img.getBoundingClientRect();
  if (!a?.width || !b.width || a.bottom < 0 || a.top > window.innerHeight) return null;
  const s = Math.max(a.width / b.width, a.height / b.height);
  const x = a.left + a.width / 2 - (b.left + b.width / 2);
  const y = a.top + a.height / 2 - (b.top + b.height / 2);
  const cx = Math.max(0, (b.width - a.width / s) / 2);
  const cy = Math.max(0, (b.height - a.height / s) / 2);
  return {
    transform: `translate(${x}px, ${y}px) scale(${s})`,
    clipPath: `inset(${cy}px ${cx}px round ${16 / s}px)`,
  };
}
const FULL = { transform: "none", clipPath: "inset(0px 0px round 16px)" };

export default function Lightbox({ photos, index, onIndex, getThumb }) {
  const dialogRef = useRef(null);
  const imgRef = useRef(null);
  const motion = useRef("zoom"); // "zoom" on open, then 1 or -1 when navigating
  const busy = useRef(false);
  const touchX = useRef(null);
  const [closing, setClosing] = useState(false);
  const isOpen = index !== null;
  const photo = isOpen ? photos[index] : null;

  useEffect(() => {
    if (!isOpen) return;
    const d = dialogRef.current;
    if (!d.open) d.showModal();
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [isOpen]);

  const finish = () => {
    busy.current = false;
    motion.current = "zoom";
    setClosing(false);
    dialogRef.current.close();
    onIndex(null);
  };

  const close = () => {
    if (busy.current) return;
    const img = imgRef.current;
    if (!img || reduced()) return finish();
    busy.current = true;
    setClosing(true);
    const target = fromThumb(img, getThumb(index));
    const anim = img.animate(
      [FULL, target || { opacity: 0, transform: "scale(0.94)" }],
      { duration: 380, easing: EASE, fill: "forwards" },
    );
    anim.onfinish = finish;
  };

  const step = (n) => {
    if (busy.current || photos.length < 2) return;
    motion.current = n;
    onIndex((index + n + photos.length) % photos.length);
  };

  const onLoad = (e) => {
    const img = e.currentTarget;
    img.style.opacity = 1;
    if (reduced()) return;
    const m = motion.current;
    const zoom = m === "zoom" && fromThumb(img, getThumb(index));
    // RTL: next image slides in from the left
    const start = zoom || { opacity: 0, transform: `translateX(${m === "zoom" ? 0 : -48 * m}px)` };
    img.animate([start, zoom ? FULL : { opacity: 1, transform: "none" }], {
      duration: zoom ? 550 : 350,
      easing: EASE,
    });
  };

  const onKey = (e) => {
    if (e.key === "ArrowLeft") step(1);
    if (e.key === "ArrowRight") step(-1);
  };

  return (
    <dialog
      ref={dialogRef}
      className={`lb${closing ? " is-closing" : ""}`}
      aria-label="عرض الصورة"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClose={() => onIndex(null)}
      onKeyDown={onKey}
      onClick={(e) => e.target.dataset.close && close()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) step(dx > 0 ? 1 : -1);
      }}
    >
      {photo && (
        <>
          <div className="lb__veil" data-close="1" />
          <button type="button" className="lb__btn lb__close" onClick={close} aria-label="إغلاق">✕</button>
          <figure className="lb__stage" data-close="1">
            <img key={photo.src} ref={imgRef} src={photo.src} alt={photo.title} onLoad={onLoad} />
            <figcaption aria-live="polite">
              <b>{photo.title}</b>
              {photos.length > 1 && (
                <small>{photo.date} ({index + 1} من {photos.length})</small>
              )}
              {photo.desc && <p>{photo.desc}</p>}
            </figcaption>
          </figure>
          {photos.length > 1 && (
            <>
              <button type="button" className="lb__btn lb__prev" onClick={() => step(-1)} aria-label="السابق">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
              <button type="button" className="lb__btn lb__next" onClick={() => step(1)} aria-label="التالي">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 6-6 6 6 6" />
                </svg>
              </button>
            </>
          )}
        </>
      )}
    </dialog>
  );
}
