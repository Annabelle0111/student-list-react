import { useState } from "react";
import "./App.css";
import StudentBadge from "./components/StudentBadge"
import NigerianStates from "./components/NigerianStates"
import FragmentExample from "./components/FragmentExample"
import ToggleSection from "./components/ToggleSection"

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
};

export default App;