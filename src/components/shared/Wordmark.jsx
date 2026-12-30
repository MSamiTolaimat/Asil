import { LOCKUP } from "../../data/lockupPaths";

// حدود كلمة «أصيل» وحدها داخل شعار lockupPaths (كي ينطبق الشعار الصاعد عليها تماماً)
const WORD_BOX = "1026.75 341.03 182.43 216.51";

/** كلمة «أصيل» كشعار للشريط العلوي: نفس الرسم الذي يصعد من شاشة المقدمة. */
export default function Wordmark() {
  return (
    <svg className="topbar__word" viewBox={WORD_BOX} aria-hidden="true">
      {LOCKUP.word.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
