import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource/el-messiri/400.css";
import "@fontsource/el-messiri/500.css";
import "@fontsource/el-messiri/600.css";
import "@fontsource/el-messiri/700.css";
import "./styles/fonts.css";
import "./styles/tokens.css";
import App from "./app/App";
// آخر استيراد: تصغير البطاقات على الهاتف (يتغلّب على ما قبله بترتيب المصدر)
import "./styles/mobile-compact.css";
// مسافات الأقسام: بعد كل ما سبق
import "./styles/sections.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
