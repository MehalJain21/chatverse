// client/src/features/chat/components/ChatWindow.jsx
import { useChat } from "../hooks/useChat";
import { getRoomName } from "../getRoomName";
import RoomList from "./RoomList";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import AiHelper from "./AiHelper";
import SearchBar from "./SearchBar";

export default function ChatWindow({ session, onLogout }) {
  const { online, rooms, activeRoom, messages, openRoom, sendMessage, onlineIds, typingName, notifyTyping } =
    useChat(session.token, onLogout);

  let title = session.user.username;
  let status = online ? "Online" : "Offline";

  if (activeRoom) {
    title = getRoomName(activeRoom, session.user.id);
    const friend = activeRoom.members.find((m) => m.user.id !== session.user.id);
    status = activeRoom.isGroup ? "Group" : onlineIds.includes(friend?.user.id) ? "Online" : "Offline";
    if (typingName) status = `${typingName} is typing...`;
  }

  return (
    <div className="window">
      <header className="title">
        <span>✦ {activeRoom ? "chat.exe" : "friends.exe"}</span>
        <button onClick={activeRoom ? () => openRoom(null) : onLogout}>
          {activeRoom ? "Back" : "Logout"}
        </button>
      </header>
      <div className="contact">♥ {title} • {status}</div>
      {activeRoom ? (
        <>
          <MessageList messages={messages} myId={session.user.id} />
          <AiHelper key={`ai-${activeRoom.id}`} token={session.token} roomId={activeRoom.id} onSend={sendMessage} />
<SearchBar key={`search-${activeRoom.id}`} token={session.token} roomId={activeRoom.id} />
         <MessageInput token={session.token} onSend={sendMessage} onTyping={notifyTyping} />
        </>
      ) : (
        <RoomList rooms={rooms} session={session} onOpen={openRoom} />
      )}
    </div>
  );
}