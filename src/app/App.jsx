import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import Intro from "../components/intro/Intro";
import Home from "../pages/Home";
import AudiencePage from "../pages/AudiencePage";
import NotFound from "../pages/NotFound";
import AmbientLight from "../components/shared/AmbientLight";

// Optional: fallback Google Form URL. The thanks board now uses an in-site modal
// (THANKS_FORM_ENDPOINT in config.js); this link is only used if that is left empty.
const FORMS = {
  thanks: "#",
};

function HomeWrapper({ forms }) {
  // Visitors arriving on home with a hash or from another page skip the intro
  const seen = () =>
    !!window.location.hash ||
    sessionStorage.getItem("aseel-intro-seen") === "1";
  const [introOn, setIntroOn] = useState(() => !seen());
  const [homeMounted, setHomeMounted] = useState(() => seen());

  // Home mounts beneath the intro as the logo transition starts, revealing behind its fade
  return (
    <>
      {homeMounted && <Home forms={forms} introActive={introOn} />}
      {introOn && (
        <Intro
          onReveal={() => setHomeMounted(true)}
          onEnter={() => setIntroOn(false)}
        />
      )}
    </>
  );
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // Backward compatibility: redirect legacy hash URLs (#/youth, #/falcons, #/home/id)
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith("#/youth") || hash === "#youth") {
      navigate("/youth", { replace: true });
    } else if (/^#\/?(falcons|qudwa)/.test(hash)) {
      navigate("/", { replace: true });
    } else if (hash.match(/^#\/home\/([\w-]+)$/)) {
      const id = hash.match(/^#\/home\/([\w-]+)$/)[1];
      navigate(`/#${id}`, { replace: true });
    }
  }, [navigate, location]);

  return (
    <>
      {/* Sunset ambient light: rendered once behind all pages */}
      <AmbientLight />
      <Routes>
        <Route path="/" element={<HomeWrapper forms={FORMS} />} />
        <Route path="/youth" element={<AudiencePage audience="youth" />} />
        {/* Falcons and Qudwa sections are removed: redirect any legacy links to home */}
        <Route path="/falcons" element={<Navigate to="/" replace />} />
        <Route path="/qudwa" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
