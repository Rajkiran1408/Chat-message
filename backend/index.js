// const express = require("express");
// const http = require("http");
// const {Server}=require("socket.io")
// const cors = require("cors");
// const { Socket } = require("dgram");

// const app = express();

// const server = http.createServer(app);

// const io = new Server(server,{
//     cors:{
//         origin:`http://localhost:3000`,
//         methods:["GET","POST"]
//     }
// })

// let users=[];

// io.on("connection",(socket)=>{
//     console.log("User Connected");

//     socket.on("join",(username)=>{
//         if(!users.some((user)=> user.id === socket.id)){
//             users.push({id:socket.id,username})
//         }
//         io.emit("users",users.map(user => user.username))
//         io.emit("message",{
//             username:"system",
//             message:`${username} has joined the chat`
//         })
//     })

//     socket.on("sendMessage",(data)=>{
//         io.emit("message",data);
//     })

//     socket.on("disconnect",()=>{
//         const user=users.find((user)=>user.id === socket.id)
//         if(user){
//             io.emit(
//                 "users",
//                 users.filter((u)=>u.id !== socket.id).map((user)=>user.username)
//             )

//             io.emit("message",{
//                 username:"system",
//                 message:`${user.username} has left thechat`
//             })
//         }
//     })
// })


// server.listen(5001,()=>{
//     console.log("server is running on 5001");
    
// })


const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

let users = [];

io.on("connection", (socket) => {
  // console.log("User Joined");
  // console.log(users);
  

  socket.on("join", (username) => {
    if (!users.some((user) => user.id === socket.id)) {

        const isToken = users.some(user=>user.username===username)
        if(isToken){
          socket.emit("usernameError","username already exits")
          return
        }
        users.push({ id: socket.id, username });
      
      
    }
    io.emit(
      "users",
      users.map((user) => user.username)
    );
    io.emit("message", {
      username: "System",
      message: `${username} has joined the chat.`,
    });
  });

 socket.on("usernameError",(msg)=>{
  io.emit("usernameError",msg)
 })
  

  socket.on("sendMessage", (data) => {
    io.emit("message", data);
  });

  socket.on("disconnect", () => {
    const user = users.find((user) => user.id === socket.id);
    if (user) {
      users = users.filter((u) => u.id !== socket.id);
      io.emit(
        "users",
        users.map((user) => user.username)
      );
      io.emit("message", {
        username: "System",
        message: `${user.username} has left the chat.`,
      });
    }
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});