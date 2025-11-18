import { useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    setChat((prev) => [...prev, { sender: "user", text: message }]);

    try {
      // const response = await axios.post("http://localhost:5000/chat", {
      //   message,
      // });
      const response = await axios.post("https://mern-ai-chatbot-production.up.railway.app/chat", {
      message,
      });

      const reply = response.data.reply;
      setChat((prev) => [...prev, { sender: "gemini", text: reply }]);
    } catch (err) {
      console.error("Error sending message:", err);
      setChat((prev) => [
        ...prev,
        { sender: "gemini", text: "Error: could not get response" },
      ]);
    }

    setMessage("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div style={{ maxWidth: 600, margin: "50px auto", fontFamily: "Arial" }}>
      <h1>Gemini Chat</h1>

      <div
        style={{
          border: "1px solid #ccc",
          padding: 10,
          minHeight: 400,
          overflowY: "auto",
          marginBottom: 10,
          borderRadius: 5,
        }}
      >
        {chat.map((msg, idx) => (
          <div
            key={idx}
            style={{
              textAlign: msg.sender === "user" ? "right" : "left",
              marginBottom: 8,
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "8px 12px",
                borderRadius: 15,
                backgroundColor: msg.sender === "user" ? "#DCF8C6" : "#EAEAEA",
              }}
            >
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: "flex" }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          style={{
            flex: 1,
            padding: 10,
            borderRadius: 5,
            border: "1px solid #ccc",
          }}
          placeholder="Type your message..."
        />
        <button
          onClick={sendMessage}
          style={{
            marginLeft: 10,
            padding: "10px 20px",
            borderRadius: 5,
            border: "none",
            backgroundColor: "#4CAF50",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default App;
