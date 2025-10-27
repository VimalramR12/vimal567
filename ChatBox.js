import React, { useState, useRef, useEffect } from "react";
import Message from "./Message";
import InputField from "./InputField";
import "./ChatBox.css";

const ChatBox = ({ darkMode }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hey there 👋", sender: "receiver", time: "10:15 AM" },
    { id: 2, text: "Hi! How are you?", sender: "sender", time: "10:16 AM" },
  ]);

  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const addMessage = (text) => {
    const newMessage = {
      id: Date.now(),
      text,
      sender: "sender",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, newMessage]);
    setIsTyping(false);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className={`chatbox-container ${darkMode ? "dark" : ""}`}>
      <div className="chatbox-messages">
        {messages.map((msg) => (
          <Message key={msg.id} text={msg.text} sender={msg.sender} time={msg.time} />
        ))}
        {isTyping && <div className="typing-indicator">Receiver is typing...</div>}
        <div ref={messagesEndRef} />
      </div>
      <InputField onSend={addMessage} onTyping={() => setIsTyping(true)} />
    </div>
  );
};

export default ChatBox;
