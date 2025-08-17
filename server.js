require('dotenv').config();
const app = require('./src/app');
const { createServer } = require("http");
const { Server } = require("socket.io");
const { main } = require('./src/services/ai.service');


const httpServer = createServer(app);
const io = new Server(httpServer, {});



// thie ie an one builtin event in socket.io
io.on("connection", (socket) => {
    console.log("a user connected");
    // this is an another builtin event in socket.io
    socket.on("disconnect", () => {
        console.log("a user disconnected");
    });

    // this is for send the msg to client
    socket.on("ai-message", async (data) => {
        console.log('received data', data);
        const response = await main(data.prompt);
        console.log("this is your response---->>", response);


        socket.emit("ai-message-response", {response});

    })




});


httpServer.listen(process.env.PORT, () => {
    console.log('Server is running on port ', process.env.PORT);
});

// io = it mean pura servewr
// sokit = it mean single user
// kae pe be agar ap ye deko code me to in ka matlab ye ho tha h 


// on 
// emit 