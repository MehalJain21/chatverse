// client/src/features/chat/hooks/usePresence.js
import { useEffect, useRef, useState } from "react";
import { socket } from "../../../shared/socket";

export function usePresence(activeRoomId) {
  const [onlineIds, setOnlineIds] = useState([]);
  const [typing, setTyping] = useState(null);
  const timer = useRef(null);
  const lastSent = useRef(0);

  useEffect(() => {
    socket.on("presence:update", setOnlineIds);
    socket.on("typing", (data) => {
      setTyping(data);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setTyping(null), 2000);
    });

    return () => {
      clearTimeout(timer.current);
      socket.off("presence:update");
      socket.off("typing");
    };
  }, []);

  function notifyTyping() {
    if (Date.now() - lastSent.current < 1000) return;
    lastSent.current = Date.now();
    socket.emit("typing", { roomId: activeRoomId });
  }

  const typingName = typing && typing.roomId === activeRoomId ? typing.username : null;

  return { onlineIds, typingName, notifyTyping };
}