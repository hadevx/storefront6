import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles.css";

const container = document.getElementById("root");
if (!container) throw new Error("Root element missing");

createRoot(container).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);

// Retire the pre-hydration splash once React has painted.
requestAnimationFrame(() => {
  const boot = document.getElementById("nova-boot");
  if (!boot) return;
  boot.dataset.done = "true";
  window.setTimeout(() => boot.remove(), 700);
});
