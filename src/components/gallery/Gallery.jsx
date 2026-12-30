import { useEffect, useRef, useState } from "react";
import SectionHead from "../shared/SectionHead";
import { LOCAL_PHOTOS, fetchPhotos } from "../../data/gallery-data";
import Lightbox from "./Lightbox";
import "./Gallery.css";
import "./Lightbox.css";

const SHOWN = 5;

export default function Gallery() {
  const [photos, setPhotos] = useState(LOCAL_PHOTOS);
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctrl = new AbortController();
    // Keep bundled photos if fetching the sheet fails
    fetchPhotos(ctrl.signal).then(setPhotos).catch(() => {});
    return () => ctrl.abort();
  }, []);

  return (
    <section id="gallery" className="sec days" aria-labelledby="gallery-title">
      <div className="sec__inner">
        <SectionHead id="gallery-title" title="من أيام أصيل" lead="لحظات عشناها معاً" />

        <ul className="days__grid" ref={gridRef}>
          {(all ? photos : photos.slice(0, SHOWN)).map((p, i) => (
            <li key={p.src} className="days__item">
              <button type="button" onClick={() => setOpen(i)}>
                <img src={p.src} alt={p.title} loading="lazy" decoding="async" />
                <span className="days__cap">
                  <b>{p.title}</b>
                  <small>{p.date}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {photos.length > SHOWN && (
          <button type="button" className="days__more" onClick={() => setAll((v) => !v)}>
            {all ? "عرض أقل" : "عرض المزيد"}
          </button>
        )}
      </div>

      <Lightbox
        photos={photos}
        index={open}
        onIndex={setOpen}
        getThumb={(i) => gridRef.current?.querySelectorAll(".days__item button")[i]}
      />
    </section>
  );
}
