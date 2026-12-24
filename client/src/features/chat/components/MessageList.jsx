// client/src/features/chat/components/MessageList.jsx
import Pixel, { chick, frog } from "../../../shared/components/Pixel";
import { useAutoScroll } from "../../../shared/hooks/useAutoScroll";
import { formatTime } from "../../../shared/utils/formatTime";

export default function MessageList({ messages, myId }) {
  const boxRef = useAutoScroll(messages);

  return (
    <main className="messages" ref={boxRef}>
      {messages.map((message) => {
        const isMine = message.senderId === myId;
        return (
          <div key={message.id} className={isMine ? "row mine" : "row"}>
            <Pixel art={isMine ? chick : frog} />
            <div className="bubble">
              <small>{message.sender.username}</small>
              <br />
              {message.imageUrl && <img className="photo" src={message.imageUrl} alt="shared" />}
              {message.text}
              <small className="time">{formatTime(message.createdAt)}</small>
            </div>
          </div>
        );
      })}
    </main>
  );
}