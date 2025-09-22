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

//example
// app.get("/", (req, res) => {
//   res.send("Welcome to the API");
// });

// const socketNameSpace = io.of("/chat");

// socketNameSpace.on("connection", (socket) => {
//   console.log("client connected to /chat");

//   socket.on("message", (msg) => {
//     console.log("message received", msg);
//     socket.emit("response", "hello from server");
//   });

//   socket.on("disconnect", () => {
//     console.log("client disconnected from /chat");
//   });
// });

//whatsapp clone

//store chat history and user status
const chatRooms = {}; //{roomId:[{sender,message,timeStamp,status}]}
const users = {}; //{socketId:{userName,roomId}}

io.on("connection", (socket) => {
  console.log("New user connected",socket.id);

  //user joins a room
  socket.on("joinRoom", ({ roomId, userName }) => {
    socket.join(roomId);
    users[socket.id] = { userName, roomId };

    if (!chatRooms[roomId]) chatRooms[roomId] = [];

    //if users exists in above that is when a new user joins, send old messages
    socket.emit("oldMessages", chatRooms[roomId]);

    //notify others in the room
    socket.to(roomId).emit("userJoined", `${userName} joined the chat`);
  });

  //handle sending messages
  socket.on("sendMessage", ({ roomId, userName, message }) => {
    const chatMessage = {
      sender: userName,
      text: message,
      timeStamp: new Date().toLocaleTimeString(),
      status: "sent", //message status -- sent,delivered,read
    };

    chatRooms[roomId].push(chatMessage);

    //send the message to everyone in the room
    io.to(roomId).emit("message", chatMessage);
  });

  //live typing indicator
  socket.on("typing", ({ roomId, userName }) => {
    socket.to(roomId).emit("typing", userName);
  });

  //mark message as read when user joins the chat
  socket.on("markRead", (roomId) => {
    chatRooms[roomId].forEach((msg) => {
      msg.status = "read";
    });
    io.to(roomId).emit("updateMessages", chatRooms[roomId]);
  });

  //handle user disconnection
  socket.on("disconnect", () => {
    if (users[socket.id]) {
      const { userName, roomId } = users[socket.id];
      socket.to(roomId).emit("userLeft", `${userName}left the chat`);
      delete users[socket.id];
    }
  });
});

server.listen(8080, () => {
  console.log("listening to port 8080");
});
