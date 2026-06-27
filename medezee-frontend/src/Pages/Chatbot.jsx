import { useState } from "react"
import axios from "axios"

function Chatbot() {

  const [message, setMessage] = useState("")
  const [chat, setChat] = useState([])

const sendMessage = async () => {

  if (!message.trim()) return

  const updatedChat = [
    ...chat,
    { sender: "user", text: message }
  ]

  setChat(updatedChat)

  try {

    const response = await axios.get(
      `http://127.0.0.1:8000/chat/health&${message}`
    )

    const aiReply = response.data.response

    setChat([
      ...updatedChat,
      { sender: "ai", text: aiReply }
    ])

  } catch (error) {

    console.error(error)

    setChat([
      ...updatedChat,
      { sender: "ai", text: "Error getting response from AI." }
    ])

  }

  setMessage("")
}

  return (
    <div style={{ padding: "30px" }}>
      <h1>AI Health Assistant</h1>

      <div
        style={{
          border: "1px solid gray",
          padding: "15px",
          height: "300px",
          overflowY: "auto",
          marginBottom: "15px"
        }}
      >
        {chat.map((msg, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            <strong>{msg.sender === "user" ? "You" : "AI"}:</strong> {msg.text}
          </div>
        ))}
      </div>

      <input
        type="text"
        placeholder="Ask a health question..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          backgroundColor: "white",
          color: "black",
          border: "1px solid gray",
          marginRight: "10px"
        }}
      />

      <button
        onClick={sendMessage}
        style={{
          padding: "10px 15px",
          backgroundColor: "#673ab7",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Send
      </button>

    </div>
  )
}

export default Chatbot