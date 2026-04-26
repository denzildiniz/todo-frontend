import { Link } from "react-router-dom"
import { useRegister } from "./useRegister"

export default function Register() {
  const { name, setName, email, setEmail, password, setPassword, loading, handleSubmit } = useRegister()

  return (
    <div className="cyber-container">
      <div className="cyber-panel">
        <h2 style={{ textAlign: "center", margin: "0 0 10px 0" }}>NEW RECRUIT</h2>

        <form onSubmit={handleSubmit} className="flex-column">
          <input
            type="text"
            placeholder="OPERATIVE NAME"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="COMM LINK (EMAIL)"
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
            {loading ? "INITIALIZING..." : "REGISTER ACCOUNT"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "15px", fontSize: "0.9em" }}>
          ALREADY REGISTERED? <Link to="/login">LOGIN HERE</Link>
        </p>
      </div>
    </div>
  )
}