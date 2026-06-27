import { useState } from "react"

function Login() {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")

  const handleLogin = () => {
    setMessage("Login request will be processed here")
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Login</h1>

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
        onClick={handleLogin}
        style={{
          padding: "10px 15px",
          backgroundColor: "#2196F3",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Login
      </button>

      <div style={{ marginTop: "20px" }}>
        <p>{message}</p>
      </div>

    </div>
  )
}

export default Login