import { useState } from "react"

function Signup() {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")

  const handleSignup = () => {
    setMessage("User registration will be processed here")
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Signup</h1>

      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            backgroundColor: "white",
            color: "black",
            border: "1px solid gray"
          }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            backgroundColor: "white",
            color: "black",
            border: "1px solid gray"
          }}
        />
      </div>

      <button
        onClick={handleSignup}
        style={{
          padding: "10px 15px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Create Account
      </button>

      <div style={{ marginTop: "20px" }}>
        <p>{message}</p>
      </div>
    </div>
  )
}

export default Signup