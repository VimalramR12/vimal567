import React from "react";
import "./Message.css";

const Message = ({ text, sender, time }) => {
  const avatar =
    sender === "sender"
      ? "https://i.pravatar.cc/40?img=3"
      : "https://i.pravatar.cc/40?img=8";

  return (
    <div className={`message-row ${sender}`}>
      <img src={avatar} alt="avatar" className="avatar" />
      <div className="message-bubble">
        <p>{text}</p>
        <span className="timestamp">{time}</span>
      </div>
    </div>
  );
};

export default Message;
