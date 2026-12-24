// features/chat/hooks/useChat.js
import { useEffect, useRef, useState } from "react";
import { socket } from "../../../shared/socket";
import { chatApi } from "../api/chat.api";
import { usePresence } from "./usePresence";

const ROOM_KEY = "chatverse-room";
const addUnique = (list, item) => (list.some((x) => x.id === item.id) ? list : [...list, item]);

export function useChat(token, onLogout) {
  const [online, setOnline] = useState(false);
  const [rooms, setRooms] = useState([]);
  const [activeId, setActiveId] = useState(() => sessionStorage.getItem(ROOM_KEY));
  const [messages, setMessages] = useState([]);
  const activeRef = useRef(activeId);
  const presence = usePresence(activeId);

  useEffect(() => {
    socket.on("connect", () => {
      setOnline(true);
      chatApi.getRooms(token).then(setRooms).catch(console.error);
    });
    socket.on("disconnect", () => setOnline(false));
    socket.on("connect_error", (error) => error.message === "Unauthorized" && onLogout());
    socket.on("room:new", (room) => setRooms((old) => addUnique(old, room)));
    socket.on("message:new", (message) => {
      if (message.roomId === activeRef.current) setMessages((old) => addUnique(old, message));
    });
    socket.auth = { token };
    socket.connect();

    return () => {
      socket.disconnect();
      socket.off();
    };
  }, [token]);

  useEffect(() => {
    if (!activeId || !online) return;
    let cancelled = false;
    chatApi
      .getMessages(token, activeId)
      .then((history) => {
        if (!cancelled) setMessages((live) => live.reduce(addUnique, history));
      })
      .catch(console.error);
    return () => {
      cancelled = true;
    };
  }, [token, activeId, online]);

  function openRoom(roomId) {
    if (roomId) sessionStorage.setItem(ROOM_KEY, roomId);
    else sessionStorage.removeItem(ROOM_KEY);
    activeRef.current = roomId;
    setMessages([]);
    setActiveId(roomId);
  }

  const sendMessage = (text, imageUrl) => socket.emit("message:send", { roomId: activeId, text, imageUrl });
  const activeRoom = rooms.find((room) => room.id === activeId);

  return { online, rooms, activeRoom, messages, openRoom, sendMessage, ...presence };
}