const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const crypto = require("crypto");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;

app.get("/health", (_req, res) => res.status(200).send("ok"));
app.use(express.static("public"));

const rooms = new Map();
const makeCode = () => crypto.randomBytes(3).toString("hex").toUpperCase();

function publicRoom(room) {
  return {
    code: room.code,
    phase: room.phase,
    players: [...room.players.values()].map(p => ({
      id: p.id, name: p.name, x: p.x, z: p.z, color: p.color, score: p.score
    }))
  };
}
function broadcast(room) {
  io.to(room.code).emit("roomUpdate", publicRoom(room));
}

io.on("connection", socket => {
  function joinRoom(room, name, done) {
    if (room.players.size >= 6) return done?.({error: "Pokój jest pełny (maks. 6 osób)."});
    if (room.phase !== "lobby") return done?.({error: "Gra już trwa."});

    const colors = ["#ff4f7b","#42d9ff","#ffd447","#a77bff","#63e69a","#ff944d"];
    const player = {
      id: socket.id,
      name: String(name || "Gracz").trim().slice(0, 16) || "Gracz",
      x: -8 + room.players.size * 3,
      z: 0,
      color: colors[room.players.size % colors.length],
      score: 0
    };

    room.players.set(socket.id, player);
    socket.join(room.code);
    socket.data.roomCode = room.code;
    done?.({code: room.code, id: socket.id});
    broadcast(room);
  }

  socket.on("createRoom", ({name} = {}, done) => {
    let code;
    do { code = makeCode(); } while (rooms.has(code));
    const room = {code, phase: "lobby", players: new Map(), startedAt: 0};
    rooms.set(code, room);
    joinRoom(room, name, done);
  });

  socket.on("joinRoom", ({code, name} = {}, done) => {
    const room = rooms.get(String(code || "").trim().toUpperCase());
    if (!room) return done?.({error: "Nie ma takiego pokoju."});
    joinRoom(room, name, done);
  });

  socket.on("move", ({x, z} = {}) => {
    const room = rooms.get(socket.data.roomCode);
    const p = room?.players.get(socket.id);
    if (!p || room.phase !== "playing") return;
    p.x = Math.max(-14, Math.min(14, Number(x) || 0));
    p.z = Math.max(-9, Math.min(9, Number(z) || 0));
    broadcast(room);
  });

  socket.on("startGame", () => {
    const room = rooms.get(socket.data.roomCode);
    if (!room || room.players.size < 2 || room.phase === "playing") return;
    room.phase = "playing";
    room.startedAt = Date.now();
    room.players.forEach(p => { p.x = -12; p.z = Math.random() * 8 - 4; });
    broadcast(room);
    io.to(room.code).emit("toast", "START! Dobiegnij do złotej mety!");

    setTimeout(() => {
      if (!rooms.has(room.code) || room.phase !== "playing") return;
      room.phase = "results";
      const sorted = [...room.players.values()].sort((a,b) => b.x-a.x);
      sorted.forEach((p,i) => p.score += Math.max(0, 6-i));
      broadcast(room);
      io.to(room.code).emit("roundOver", sorted.map((p,i) => ({
        name:p.name, place:i+1, score:p.score
      })));
    }, 60000);
  });

  socket.on("disconnect", () => {
    const code = socket.data.roomCode;
    const room = rooms.get(code);
    if (!room) return;
    room.players.delete(socket.id);
    if (!room.players.size) rooms.delete(code);
    else broadcast(room);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`TOTALNY CHAOS działa na porcie ${PORT}`);
});
