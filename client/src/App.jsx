// client/src/App.jsx
import { useState } from "react";
import AuthWindow from "./features/auth/components/AuthWindow";
import ChatWindow from "./features/chat/components/ChatWindow";
import "./styles/chat.css";

const KEY = "chatverse_session";

export default function App() {
  const [session, setSession] = useState(() => JSON.parse(sessionStorage.getItem(KEY)));

  function login(data) {
    sessionStorage.setItem(KEY, JSON.stringify(data));
    setSession(data);
  }

  function logout() {
    sessionStorage.removeItem(KEY);
    setSession(null);
  }

  return session ? <ChatWindow session={session} onLogout={logout} /> : <AuthWindow onSuccess={login} />;
}