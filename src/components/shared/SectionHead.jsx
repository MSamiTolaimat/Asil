import "./SectionHead.css";

/**
 * Section header: title reveals word by word, followed by a golden rule
 * drawn from the right with a centered diamond. No eyebrow tags above the title.
 */
export default function SectionHead({ id, className = "", title, lead }) {
  const words = String(title).trim().split(/\s+/);

  return (
    <header
      className={`sec__head sec-head--alive${className ? ` ${className}` : ""}`}
      data-reveal
      style={{ "--words": words.length }}
    >
      <h2 id={id} className="sec__title">
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="sec-title__word"
            style={{ "--w": i }}
          >
            {word}
          </span>
        ))}
      </h2>
      <span className="sec-title__rule" aria-hidden="true" />
      {lead ? <p className="sec__lead">{lead}</p> : null}
    </header>
  );
}
