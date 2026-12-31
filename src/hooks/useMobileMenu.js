import { useEffect, useRef, useState } from "react";

export default function useMobileMenu() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const menu = menuRef.current;
    const toggle = toggleRef.current;
    const header = menu.closest("header");
    const page = header.parentElement;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const mobile = window.matchMedia("(max-width: 760px)");
    const background = [
      ...[...page.children].filter((element) => element !== header),
      header.querySelector(".topbar__brand"),
    ].filter((element) => element && !element.hasAttribute("inert"));

    root.style.overflow = "hidden";
    background.forEach((element) => element.setAttribute("inert", ""));

    const focusOptions = { preventScroll: true };
    const getItems = () => [...menu.querySelectorAll("a[href], button:not([disabled])")].filter(
      (element) => element.tabIndex >= 0 && element.getClientRects().length > 0,
    );
    (getItems()[0] || toggle).focus(focusOptions);

    function onKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      // Put the close button after the links in the keyboard cycle.
      const items = [...getItems(), toggle];
      const index = items.indexOf(document.activeElement);
      const next = index + (event.shiftKey ? -1 : 1);
      if (index >= 0 && next >= 0 && next < items.length) return;

      event.preventDefault();
      (event.shiftKey ? items.at(-1) : items[0]).focus(focusOptions);
    }

    function onResize(event) {
      if (!event.matches) setMenuOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    mobile.addEventListener("change", onResize);
    return () => {
      root.style.overflow = previousOverflow;
      background.forEach((element) => element.removeAttribute("inert"));
      window.removeEventListener("keydown", onKeyDown);
      mobile.removeEventListener("change", onResize);
      if (mobile.matches && toggle.isConnected) toggle.focus(focusOptions);
    };
  }, [menuOpen]);

  return { menuOpen, setMenuOpen, menuRef, toggleRef };
}
