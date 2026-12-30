import { useEffect, useRef } from "react";

/**
 * Single golden underline that slides between desktop nav links.
 * Tracks the active section and temporarily follows pointer hover or keyboard focus.
 */
export default function NavInk({ activeId }) {
  const inkRef = useRef(null);

  useEffect(() => {
    const ink = inkRef.current;
    const nav = ink.parentElement;
    const links = [...nav.querySelectorAll(".topbar__link")];
    let hovered = null;
    let focused = null;

    const place = () => {
      const target =
        hovered || focused || links.find((l) => l.dataset.id === activeId);

      // No link for the active section (hero / contact): fade the underline out in place
      if (!target) {
        ink.classList.remove("is-visible");
        return;
      }

      // When appearing from hidden, snap into place without sliding from the old position
      const appearing = !ink.classList.contains("is-visible");
      if (appearing) ink.style.transition = "none";

      ink.style.width = `${target.offsetWidth}px`;
      ink.style.transform = `translate(${target.offsetLeft}px, ${
        target.offsetTop + target.offsetHeight - 2
      }px)`;

      if (appearing) {
        void ink.offsetWidth; // Force reflow before re-enabling transition
        ink.style.transition = "";
        ink.classList.add("is-visible");
      }
    };

    const onOver = (e) => {
      hovered = e.target.closest(".topbar__link");
      place();
    };
    const onLeave = () => {
      hovered = null;
      place();
    };
    const onFocus = (e) => {
      const link = e.target.closest(".topbar__link");
      focused = link?.matches(":focus-visible") ? link : null;
      place();
    };
    const onBlur = () => {
      focused = null;
      place();
    };

    nav.addEventListener("pointerover", onOver);
    nav.addEventListener("pointerleave", onLeave);
    nav.addEventListener("focusin", onFocus);
    nav.addEventListener("focusout", onBlur);

    // Re-measure on viewport resize or after webfont loads
    const ro = new ResizeObserver(place);
    [nav, ...links].forEach((el) => ro.observe(el));
    place();

    return () => {
      ro.disconnect();
      nav.removeEventListener("pointerover", onOver);
      nav.removeEventListener("pointerleave", onLeave);
      nav.removeEventListener("focusin", onFocus);
      nav.removeEventListener("focusout", onBlur);
    };
  }, [activeId]);

  return <span ref={inkRef} className="topbar__ink" aria-hidden="true" />;
}
