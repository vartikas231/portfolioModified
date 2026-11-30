import React, { useContext } from "react";
import axios from "axios";
import './admin.css';
import API_BASE_URL from "../../apiConfig";
import { DataContext } from "../context/GlobalContext";

const THEMES = [
  { key: "dark", label: "Dark (navy & teal, with a subtle star field)", swatch: "#5eead4" },
  { key: "light", label: "Light (indigo)", swatch: "#4338ca" },
];

const ThemeAdmin = () => {
  const state = useContext(DataContext);
  const [theme, setTheme] = state.theme;

  const selectTheme = async (key) => {
    setTheme(key); // instant preview, applied via the effect in GlobalContext
    try {
      await axios.put(`${API_BASE_URL}/layout`, { theme: key });
    } catch (error) {
      console.error("Error saving theme:", error);
    }
  };

  return (
    <div className="theme-admin">
      <div className="theme-option-list">
        {THEMES.map((t) => (
          <div
            key={t.key}
            className={`theme-option ${theme === t.key ? "active" : ""}`}
            onClick={() => selectTheme(t.key)}
          >
            <span
              className="theme-option-swatch"
              style={{ backgroundColor: t.swatch }}
            ></span>
            {t.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThemeAdmin;
