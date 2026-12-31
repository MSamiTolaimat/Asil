import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import Intro from "../components/intro/Intro";
import { readSeen } from "../components/intro/introSession";
import { getLegacyRedirect } from "./legacyRoutes";
import Home from "../pages/Home";
import AudiencePage from "../pages/AudiencePage";
import NotFound from "../pages/NotFound";
import AmbientLight from "../components/shared/AmbientLight";

function HomeWrapper() {
  const { hash } = useLocation();
  const [skipIntro] = useState(() => Boolean(hash) || readSeen());
  const [introOn, setIntroOn] = useState(!skipIntro);
  const [homeMounted, setHomeMounted] = useState(skipIntro);

  // Home mounts beneath the intro as the logo transition starts, revealing behind its fade
  return (
    <>
      {homeMounted && <Home introActive={introOn} />}
      {introOn && (
        <Intro
          skipIfSeen={false}
          onReveal={() => setHomeMounted(true)}
          onEnter={() => setIntroOn(false)}
        />
      )}
    </>
  );
}

export default function App() {
  const navigate = useNavigate();
  const { hash } = useLocation();

  // Backward compatibility: redirect legacy hash URLs (#/youth, #/falcons, #/home/id)
  useEffect(() => {
    const target = getLegacyRedirect(hash);
    if (target) navigate(target, { replace: true });
  }, [navigate, hash]);

  return (
    <>
      {/* Sunset ambient light: rendered once behind all pages */}
      <AmbientLight />
      <Routes>
        <Route path="/" element={<HomeWrapper />} />
        <Route path="/youth" element={<AudiencePage audience="youth" />} />
        {/* Falcons and Qudwa sections are removed: redirect any legacy links to home */}
        <Route path="/falcons" element={<Navigate to="/" replace />} />
        <Route path="/qudwa" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
