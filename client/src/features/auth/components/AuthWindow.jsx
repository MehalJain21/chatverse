import { useState } from "react";
import { authenticate } from "../api/auth.api";
import Pixel, { chick, frog } from "../../../shared/components/Pixel";

export default function AuthWindow({ onSuccess }) {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      onSuccess(await authenticate(mode, username, password));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="window">
      <header className="title"><span>✦ {mode}.exe</span></header>
      <div className="pets"><Pixel art={chick} /><Pixel art={frog} /></div>
      <form className="auth" onSubmit={handleSubmit}>
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="username" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" />
        {error && <p>{error}</p>}
        <button>{mode === "login" ? "Login" : "Create account"}</button>
      </form>
      <button className="link" onClick={() => setMode(mode === "login" ? "register" : "login")}>
        {mode === "login" ? "New here? Sign up" : "Have an account? Login"}
      </button>
    </div>
  );
}