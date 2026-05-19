import React, { useState } from "react";

export default function DarkMood() {
  const [darkMode, setDarkMode] = useState(false);
  console.log(darkMode);

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#333" : "#fff",
        color: darkMode ? "#fff" : "#333",
        padding: "20px",
      }}
    >
      <button onClick={() => setDarkMode(!darkMode)}>
        switch to {darkMode ? "Light" : "Dark"} mode
      </button>
      <h2>You are in {darkMode ? "Dark" : "light"} mode</h2>
    </div>
  );
}

// !false=true
// !true=false
