import { GALLERY_CSV_URL } from "../config/config";
import { parseCSV } from "./csv";
import expo from "../assets/gallery/expo.webp";
import football from "../assets/gallery/football.webp";
import swimming from "../assets/gallery/swimming.webp";
import course from "../assets/gallery/course.webp";
import honoring from "../assets/gallery/honoring.webp";
import meeting from "../assets/gallery/meeting.webp";
import mosque from "../assets/gallery/mosque.webp";

/** Bundled site photos. The first one is the featured large photo. Replaced by Google Sheet if configured. */
export const LOCAL_PHOTOS = [
  { src: expo, title: "معرض High Tech", date: "نيسان 2026" },
  { src: mosque, title: "محاضرة في المسجد", date: "كانون الثاني 2026" },
  { src: football, title: "مباراة كرة القدم", date: "آب 2026" },
  { src: swimming, title: "نشاط السباحة", date: "تموز 2026" },
  { src: course, title: "لقاء تدريبي", date: "حزيران 2026" },
  { src: honoring, title: "تكريم المتميّزين", date: "حزيران 2026" },
  { src: meeting, title: "لقاء طلاب أصيل", date: "نيسان 2026" },
];

/** Reads columns: العنوان | التاريخ | الرابط | الوصف (optional). The last added row appears first (featured). */
export async function fetchPhotos(signal) {
  if (!GALLERY_CSV_URL) return LOCAL_PHOTOS;
  const res = await fetch(GALLERY_CSV_URL, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const [head = [], ...rows] = parseCSV(await res.text());
  const col = (name) => head.findIndex((h) => h.trim() === name);
  const [t, d, u] = [col("العنوان"), col("التاريخ"), col("الرابط")];
  const desc = col("الوصف"); // optional column
  if (u < 0) return LOCAL_PHOTOS;
  const photos = rows
    .map((r) => ({
      src: (r[u] || "").trim(),
      desc: (r[desc] || "").trim(),
      title: (r[t] || "").trim(),
      date: (r[d] || "").trim(),
    }))
    .filter((p) => p.src.startsWith("https://"))
    .reverse();
  return photos.length ? photos : LOCAL_PHOTOS;
}
