import { useState } from "react";
import Clock from "./Clock";
import "./App.css";

const accentOptions = [
  { name: "Terracotta", value: "terracotta", color: "#b75d45", soft: "rgba(183, 93, 69, 0.14)" },
  { name: "Sage", value: "sage", color: "#708c72", soft: "rgba(112, 140, 114, 0.16)" },
  { name: "Ocean", value: "ocean", color: "#397b83", soft: "rgba(57, 123, 131, 0.15)" },
  { name: "Cobalt", value: "cobalt", color: "#4169a1", soft: "rgba(65, 105, 161, 0.14)" },
  { name: "Lavender", value: "lavender", color: "#866f9f", soft: "rgba(134, 111, 159, 0.15)" },
  { name: "Rose", value: "rose", color: "#b66b78", soft: "rgba(182, 107, 120, 0.14)" },
  { name: "Mustard", value: "mustard", color: "#b88932", soft: "rgba(184, 137, 50, 0.15)" },
  { name: "Plum", value: "plum", color: "#79546f", soft: "rgba(121, 84, 111, 0.15)" },
  { name: "Clay", value: "clay", color: "#a66b4f", soft: "rgba(166, 107, 79, 0.15)" },
  { name: "Eucalyptus", value: "eucalyptus", color: "#4d8178", soft: "rgba(77, 129, 120, 0.15)" },
];

function App() {
  const [accent, setAccent] = useState("terracotta");
  const selectedAccent = accentOptions.find((option) => option.value === accent);

  return (
    <main
      className="clock-page"
      style={{ "--accent": selectedAccent.color, "--accent-soft": selectedAccent.soft }}
    >
      <div className="ambient-glow" aria-hidden="true" />
      <section className="clock-shell" aria-label="Digital clock">
        <div className="clock-topline">
          <span className="status-dot" aria-hidden="true" />
          <span>Local time</span>
          <label className="accent-picker">
            <span>Accent</span>
            <select value={accent} onChange={(event) => setAccent(event.target.value)}>
              {accentOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="clock-heading">
          <p className="eyebrow">The present moment</p>
          <h1>Digital Clock</h1>
          <p className="subheading">A quiet place to keep time.</p>
        </div>
        <Clock />
        <footer className="clock-footer">
          <span>24 hour precision</span>
          <span className="footer-rule" aria-hidden="true" />
          <span>Updated every second</span>
        </footer>
      </section>
    </main>
  );
}

export default App;