import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import "./experiences.css";
import App from "./App.jsx";
import { PRERENDER_ROUTES } from "./data/prerenderRoutes.js";

const rootEl = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

function normalizePathname(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

const path = normalizePathname(window.location.pathname);
const canHydrate = rootEl.hasChildNodes() && PRERENDER_ROUTES.includes(path);

if (canHydrate) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
