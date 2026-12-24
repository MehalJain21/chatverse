// features/chat/components/SearchBar.jsx
import { useState } from "react";
import { chatApi } from "../api/chat.api";

export default function SearchBar({ token, roomId }) {
  const [term, setTerm] = useState("");
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      setResults(await chatApi.search(token, roomId, term));
    } catch (err) {
      setResults(null);
      setError(err.message);
    }
  }

  function clear() {
    setTerm("");
    setResults(null);
    setError("");
  }

  return (
    <div className="ai">
      <form className="new-chat" onSubmit={handleSubmit}>
        <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="search messages..." />
        <button>🔍</button>
      </form>
      {error && <p>{error}</p>}
      {results && (
        <div className="contact results">
          {results.length === 0 && <p>No messages found</p>}
          {results.map((m) => (
            <p key={m.id}>
              <b>{m.sender.username}:</b> {m.text}
              <small> ({new Date(m.createdAt).toLocaleDateString("en-IN")})</small>
            </p>
          ))}
          <button className="link" onClick={clear}>Close</button>
        </div>
      )}
    </div>
  );
}