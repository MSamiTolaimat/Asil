import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const compactLayout = window.matchMedia("(max-width: 1279px)");
    const scroller = document.scrollingElement;

    function updateProgress() {
      if (!compactLayout.matches || !scroller) return;

      const scrollRange = scroller.scrollHeight - scroller.clientHeight;
      const fraction = scrollRange > 0 ? scroller.scrollTop / scrollRange : 0;
      setProgress(Math.max(0, Math.min(1, fraction)));
    }

    const observer = new ResizeObserver(updateProgress);
    observer.observe(document.body);
    compactLayout.addEventListener("change", updateProgress);
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();

    return () => {
      observer.disconnect();
      compactLayout.removeEventListener("change", updateProgress);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div
      className="topbar__progress"
      role="progressbar"
      aria-label="تقدّم تصفّح الصفحة"
      aria-valuenow={Math.floor(progress * 100)}
    >
      <div className="topbar__progress-fill" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
