// server/src/server.js
import { createServer } from "http";
import { Server } from "socket.io";
import app from "./app.js";
import { PORT, CLIENT_URL } from "./config/env.js";
import { socketAuth } from "./features/auth/auth.socket.js";
import { registerMessageSocket } from "./features/messages/message.socket.js";
import { registerRoomSocket } from "./features/rooms/room.socket.js";
import { registerPresenceSocket } from "./features/presence/presence.socket.js";

const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: CLIENT_URL } });

io.use(socketAuth);
app.set("io", io);
io.on("connection", (socket) => {
  registerMessageSocket(io, socket);
  registerRoomSocket(socket);
  registerPresenceSocket(io, socket);
});



httpServer.listen(PORT, () => console.log(`Server running on port ${PORT}`));