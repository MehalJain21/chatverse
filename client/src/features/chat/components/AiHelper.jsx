// features/chat/components/AiHelper.jsx
import { useState } from "react";
import { chatApi } from "../api/chat.api";

const withTimeout = (promise, ms) =>
  Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("AI is busy. Please try again.")), ms)
    ),
  ]);

export default function AiHelper({ token, roomId, onSend }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function ask(task) {
    setLoading(true);
    setResult(null);
    try {
   const { text } = await withTimeout(chatApi.askAI(token, roomId, task), 60000);
      setResult({ task, text });
    } catch (err) {
      setResult({ task: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ai">
      <div className="ai-buttons">
        <button disabled={loading} onClick={() => ask("summary")}>✨ Summary</button>
        <button disabled={loading} onClick={() => ask("reply")}>💡 Suggest reply</button>
      </div>
      {loading && <p>thinking...</p>}
      {result && !loading && (
        <div className="contact">
          <p>{result.text}</p>
          {result.task === "reply" && (
            <button onClick={() => { onSend(result.text); setResult(null); }}>Send this</button>
          )}
          <button className="link" onClick={() => setResult(null)}>Close</button>
        </div>
      )}
    </div>
  );
}