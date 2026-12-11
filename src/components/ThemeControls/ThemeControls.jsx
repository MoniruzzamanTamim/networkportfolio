import React, { useEffect, useState } from "react";
import "./ThemeControls.css";

const STORAGE_KEY = "network-portfolio-appearance";

const loadMode = () => {
  try {
    const savedSettings = window.localStorage.getItem(STORAGE_KEY);
    if (!savedSettings) return "dark";

    return JSON.parse(savedSettings).mode === "light" ? "light" : "dark";
  } catch (error) {
    console.error("Appearance mode could not be loaded:", error);
    return "dark";
  }
};

const ThemeControls = () => {
  const [mode, setMode] = useState(loadMode);
  const nextMode = mode === "dark" ? "light" : "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ mode }));
    } catch (error) {
      console.error("Appearance mode could not be saved:", error);
    }
  }, [mode]);

  return (
    <div className="theme-controls">
      <button
        type="button"
        className="theme-controls__trigger"
        aria-label={`Switch to ${nextMode} mode`}
        onClick={() => setMode((current) => (current === "dark" ? "light" : "dark"))}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {mode === "dark" ? (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </>
          ) : (
            <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
          )}
        </svg>
        <span className="theme-controls__tooltip" role="tooltip">
          Switch to {nextMode} mode
        </span>
      </button>
    </div>
  );
};

export default ThemeControls;
