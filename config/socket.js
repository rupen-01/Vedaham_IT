const Message = require("../models/Message");

const initSocket = (server) => {
  const io = require("socket.io")(server, {
    cors: {
      origin: "*",
    },
  });

  io.on("connection", (socket) => {
    console.log("User Connected");

    socket.on("sendMessage", async (data) => {
      const message = await Message.create(data);
      io.emit("receiveMessage", message);
    });

    socket.on("disconnect", () => {
      console.log("User Disconnected");
    });
  });
};

module.exports = initSocket;
