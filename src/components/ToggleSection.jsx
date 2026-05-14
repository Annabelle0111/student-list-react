import { useState } from "react";

const ToggleSection = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`card ${darkMode ? "dark" : "light"}`}>
      <h2>Toggle UI State</h2>

      <p>
        {darkMode
          ? "Dark Mode Activated"
          : "Light Mode Activated"}
      </p>

      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Mode
      </button>
    </div>
  );
};

export default ToggleSection;