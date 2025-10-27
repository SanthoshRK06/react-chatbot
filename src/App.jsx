import { useState } from "react";
import robotImage from "./assets/robot.png";
import userImage from "./assets/user.png";
import "./App.css";

const App = () => {
  const [input, setInput] = useState("");
  const [chatMessages, setChatMessages] = useState([]);

  const sendMessage = () => {
    if (!input.trim()) return;
    setChatMessages([
      ...chatMessages,
      {
        id: crypto.randomUUID(),
        message: input,
        sender: "user",
      },
    ]);

    const botResponse = window.Chatbot.getResponse(input);

    setChatMessages((prevMessages) => [
      ...prevMessages,
      {
        id: crypto.randomUUID(),
        message: botResponse,
        sender: "robot",
      },
    ]);

    setInput("");
  };

  return (
    <div className="app-container">
      <div className="container">
        <input
          type="text"
          placeholder="Send message to chatbot"
          size={30}
          value={input}
          className="chat-input"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage} className="send-button">
          Send
        </button>
      </div>
      {chatMessages.map((chat) => (
        <div className="chat-box">
          <div className={chat.sender === "user" ? "chat-user" : "chat-robot"}>
            {chat.sender === "robot" && (
              <img src={robotImage} alt="Robot" width="50" />
            )}
            <div className="chat-message">{chat.message}</div>
            {chat.sender === "user" && (
              <img src={userImage} alt="User" width="50" />
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default App;
