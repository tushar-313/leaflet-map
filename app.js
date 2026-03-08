const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const socketio=require('socket.io');
const http=require('http');
const path = require('path');

const server=http.createServer(app);
const io=socketio(server); 
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
  console.log(`socket connected:`);
  socket.on('sendLocation', (data) => {
    io.emit("received-location",{id: socket.id,...data});
  });
  
});

app.get('/', (req, res) => {
  res.render('index');
});

server.listen(port, () => {
  console.log(`app listening on port ${port}`);
});