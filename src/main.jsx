import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

function mountApp() {
  const root = document.getElementById("root");
  const app = (
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
  const path = window.location.pathname.replace(/\/$/, "") || "/";

  const hasTourPreset = path === "/customize-tour" && window.location.search;
  if (root.dataset.prerendered === path && !hasTourPreset) {
    hydrateRoot(root, app);
  } else {
    // Development and unknown routes use the normal client renderer.
    createRoot(root).render(app);
  }
}

// Give the prerendered document its first frame before attaching React.
function start() {
  const rendered = document.getElementById("root")?.hasAttribute("data-prerendered");
  if (rendered && document.visibilityState === "visible") {
    requestAnimationFrame(() => setTimeout(mountApp, 0));
  } else {
    mountApp();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start, { once: true });
} else {
  start();
}
