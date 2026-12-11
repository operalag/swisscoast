import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./index.css";

// index.html carries generic tags for crawlers without JavaScript. Every page sets its own, so remove the
// generic ones first; otherwise search engines see two descriptions and two company blocks.
document.head.querySelectorAll("[data-fallback]").forEach((element) => element.remove());

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <ThemeProvider defaultTheme="system" storageKey="swisscoast-theme">
        <App />
      </ThemeProvider>
    </HelmetProvider>
  </StrictMode>
);
