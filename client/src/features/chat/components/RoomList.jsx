// features/chat/components/RoomList.jsx
import { useState } from "react";
import { chatApi } from "../api/chat.api";
import { getRoomName } from "../getRoomName";

export default function RoomList({ rooms, session, onOpen }) {
  const [friend, setFriend] = useState("");
  const [groupName, setGroupName] = useState("");
  const [members, setMembers] = useState("");
  const [error, setError] = useState("");

  async function create(e, action) {
    e.preventDefault();
    setError("");
    try {
      const room = await action();
      onOpen(room.id);
    } catch (err) {
      setError(err.message);
    }
  }

  const startPrivate = () => chatApi.createPrivate(session.token, friend);
  const startGroup = () =>
    chatApi.createGroup(session.token, groupName, members.split(",").map((m) => m.trim()).filter(Boolean));

  return (
    <>
      <form className="new-chat" onSubmit={(e) => create(e, startPrivate)}>
        <input value={friend} onChange={(e) => setFriend(e.target.value)} placeholder="friend's username" />
        <button>Chat</button>
      </form>
      <form className="new-chat" onSubmit={(e) => create(e, startGroup)}>
        <input value={groupName} onChange={(e) => setGroupName(e.target.value)} placeholder="group name" />
        <input value={members} onChange={(e) => setMembers(e.target.value)} placeholder="riya, aman" />
        <button>Group</button>
      </form>
      {error && <p>{error}</p>}
      <div className="rooms">
        {rooms.map((room) => (
          <button key={room.id} className="link" onClick={() => onOpen(room.id)}>
            {room.isGroup ? "★" : "♥"} {getRoomName(room, session.user.id)}
          </button>
        ))}
      </div>
    </>
  );
}