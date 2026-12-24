// features/chat/components/MessageInput.jsx
import { useState } from "react";
import { uploadImage } from "../api/upload.api";

export default function MessageInput({ token, onSend, onTyping }) {
  const [text, setText] = useState("");
  const [uploading, setUploading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text);
    setText("");
  }

  async function handleFile(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return alert("Choose an image under 5 MB");

    setUploading(true);
    try {
      onSend("", await uploadImage(token, file));
    } catch (err) {
      alert(err.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <form className="bottom" onSubmit={handleSubmit}>
      <label className="upload">
        {uploading ? "..." : "📷"}
        <input type="file" accept="image/*" hidden disabled={uploading} onChange={handleFile} />
      </label>
      <input
        value={text}
        onChange={(e) => { setText(e.target.value); onTyping(); }}
        placeholder="type message..."
      />
      <button>Send</button>
    </form>
  );
}