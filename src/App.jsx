import { useState } from "react";
import "./App.css";

const StudentBadge = ({ name, score }) => {
  return (
    <div className="card">
      <h2>{name}</h2>

      <p>
        Result: {score >= 70 ? "Excellent Student" : "Keep Improving"}
      </p>

      {score >= 90 && <span className="badge">Top Student</span>}
    </div>
  );
} 

const NigerianStates = () => {
  const states = [
    "Lagos",
    "Abuja",
    "Akwa Ibom",
    "Kano",
    "Kaduna",
    "Rivers",
    "Enugu",
    "Oyo",
  ];

  return (
    <div className="card">
      <h2>Nigerian States</h2>

      <ul>
        {states.map((state, index) => (
          <li key={index}>{state}</li>
        ))}
      </ul>
    </div>
  );
}

const FragmentExample = () => {
  return (
    <>
      <div className="card">
        <p>An example of the use of react fragment.</p>
      </div>
    </>
  );
}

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
}

const App = () => {
  const studentName = "Dominic";
  const currentYear = new Date().getFullYear();

  return (
    <>
      <div className="container">
        <h1>JSX Page</h1>

        <p className="intro">
          Welcome {studentName}! The year is {currentYear}.
        </p>

        <StudentBadge name="Dominic Akpan" score={95} />

        <NigerianStates />

        <FragmentExample />

        <ToggleSection />
      </div>
    </>
  );
}

export default App;