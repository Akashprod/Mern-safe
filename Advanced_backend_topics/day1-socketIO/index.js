const express = require("express");
const http = require("http");
const socketIO = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

app.get("/", (req, res) => {
  res.send("Welcome to the API");
});

const socketNameSpace = io.of("/chat");

let count = 0;
socketNameSpace.on("connection", (socket) => {
  count++;
  socketNameSpace.emit("newUser", count);

  socket.on("message", (msg) => {
   socketNameSpace.emit("userMsg", msg);

  });

  socket.on("disconnect", () => {
    count--;
    socketNameSpace.emit("newUser", count);
  });
});

server.listen(8081, () => {
  console.log("listening to port 8081");
});
