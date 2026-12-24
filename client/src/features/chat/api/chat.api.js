// features/chat/api/chat.api.js
import { API_URL } from "../../../shared/config";

async function request(path, token, body) {
  const response = await fetch(`${API_URL}${path}`, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}

export const chatApi = {
  getRooms: (token) => request("/rooms", token),
  getMessages: (token, roomId) => request(`/rooms/${roomId}/messages`, token),
  createPrivate: (token, username) => request("/rooms/private", token, { username }),
  createGroup: (token, name, usernames) => request("/rooms/group", token, { name, usernames }),
  getUploadSignature: (token) => request("/media/signature", token),
    askAI: (token, roomId, task) => request(`/ai/${roomId}/${task}`, token, {}),
      search: (token, roomId, term) => request(`/rooms/${roomId}/search?q=${encodeURIComponent(term)}`, token),
};

  