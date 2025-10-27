import React, { useState } from "react";
import "./InputField.css";

const InputField = ({ onSend, onTyping }) => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
    else onTyping();
  };

  return (
    <div className="input-container">
      <input
        type="text"
        placeholder="Type a message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        autoFocus
      />
      <button onClick={handleSend}>Send</button>
    </div>
  );
};

export default InputField;
