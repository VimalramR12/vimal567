import React, { useState } from "react";
import ChatBox from "./components/ChatBox";
import "./index.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark-mode" : "app"}>
      <header className="app-header">
        <h2>💬 Chat Application</h2>
        <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>
      <ChatBox darkMode={darkMode} />
    </div>
  );
}

export default App;
