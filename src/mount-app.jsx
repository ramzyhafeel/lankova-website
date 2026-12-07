import React, { useLayoutEffect } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";

function Ready({ onReady }) {
  useLayoutEffect(onReady, [onReady]);
  return null;
}

export function mountApp(onReady) {
  const root = document.getElementById("root");
  const app = (
    <React.StrictMode>
      <BrowserRouter>
        <App />
        <Ready onReady={onReady} />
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

