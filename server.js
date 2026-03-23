const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.use(express.static(path.join(__dirname, 'public')));

let currentGameState = {
    chapterId: 'intro',
    playerChoice: null
};

// Load story to have it server-side if needed (optional but good practice)
const story = JSON.parse(fs.readFileSync(path.join(__dirname, 'public', 'story.json'), 'utf-8'));

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);
    
    // When a user connects, send them the current game state
    socket.emit('gameStateUpdate', currentGameState);

    // When the GM pushes a new chapter
    socket.on('pushChapter', (data) => {
        console.log('GM pushed chapter:', data.chapterId);
        currentGameState.chapterId = data.chapterId;
        currentGameState.playerChoice = null; // Reset choice for the new chapter
        
        // Broadcast to everyone (including the player)
        io.emit('gameStateUpdate', currentGameState);
    });

    // When the Player makes a choice
    socket.on('playerMadeChoice', (data) => {
        console.log('Player made choice:', data.choiceId);
        currentGameState.playerChoice = data.choiceId;
        
        // Update everyone (useful to notify the GM)
        io.emit('playerGameStateUpdate', currentGameState);
    });

    // WebRTC Signaling
    socket.on('webrtc-offer', (data) => {
        socket.broadcast.emit('webrtc-offer', data);
    });

    socket.on('webrtc-answer', (data) => {
        socket.broadcast.emit('webrtc-answer', data);
    });

    socket.on('webrtc-ice-candidate', (data) => {
        socket.broadcast.emit('webrtc-ice-candidate', data);
    });

    // Chat / Interposed messages
    socket.on('sendMessage', (data) => {
        socket.broadcast.emit('receiveMessage', data);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`[+] Premium RPG Server running at http://localhost:${PORT}`);
});
