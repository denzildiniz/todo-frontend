import { Link } from "react-router-dom"
import { useLogin } from "./useLogin"

export default function Login() {
  const { email, setEmail, password, setPassword, loading, handleSubmit } = useLogin()

  return (
    <div className="cyber-container">
      <div className="cyber-panel">
        <h2 style={{ textAlign: "center", margin: "0 0 10px 0" }}>SYSTEM LOGIN</h2>

        <form onSubmit={handleSubmit} className="flex-column">
          <input
            type="email"
            placeholder="ACCESS EMAIL"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="PASSCODE"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button disabled={loading} style={{ marginTop: "10px" }}>
            {loading ? "AUTHENTICATING..." : "INITIATE LOGIN"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "15px", fontSize: "0.9em" }}>
          NEW RECRUIT? <Link to="/register">REGISTER HERE</Link>
        </p>
      </div>
    </div>
  )
}