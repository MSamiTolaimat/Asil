import { LOCKUP } from "../../data/lockupPaths";

// Bounds of the "Asil" word alone within lockupPaths (so the rising logo aligns exactly)
const WORD_BOX = "1026.75 341.03 182.43 216.51";

/** "Asil" wordmark for the top bar: same vector paths that ascend from the intro screen. */
export default function Wordmark() {
  return (
    <svg className="topbar__word" viewBox={WORD_BOX} aria-hidden="true">
      {LOCKUP.word.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
