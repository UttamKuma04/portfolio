// ============================================================
// main.tsx: React entry point.
//
// Import order is load-bearing: fonts and tokens must be defined
// before index.css consumes them, and before Tailwind's utilities
// reference the custom properties.
// ============================================================
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/fonts.css";
import "./styles/theme.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
