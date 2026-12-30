import { useEffect, useRef } from "react";

/**
 * خط ذهبي واحد ينزلق بين روابط الناف (سطح المكتب).
 * يتبع القسم الحالي، وينتقل مؤقتاً إلى الرابط تحت المؤشر أو تركيز لوحة المفاتيح.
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

      // لا رابط للقسم الحالي (الافتتاحية / التواصل): يتلاشى الخط في مكانه
      if (!target) {
        ink.classList.remove("is-visible");
        return;
      }

      // عند الظهور من الاختفاء يوضع مباشرة دون انزلاق من موضع قديم
      const appearing = !ink.classList.contains("is-visible");
      if (appearing) ink.style.transition = "none";

      ink.style.width = `${target.offsetWidth}px`;
      ink.style.transform = `translate(${target.offsetLeft}px, ${
        target.offsetTop + target.offsetHeight - 2
      }px)`;

      if (appearing) {
        void ink.offsetWidth; // تثبيت الموضع قبل إعادة الحركة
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

    // يعيد القياس عند تغيّر العرض أو اكتمال تحميل الخط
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
