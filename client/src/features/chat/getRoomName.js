// features/chat/getRoomName.js
export function getRoomName(room, myId) {
  if (room.isGroup) return room.name;
  return room.members.find((member) => member.user.id !== myId)?.user.username;
}