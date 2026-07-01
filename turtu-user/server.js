const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    },
    // Add transport logging
    allowEIO3: true,
    transports: ['websocket', 'polling']
});

// Log all incoming connections at HTTP level
server.on('connection', (socket) => {
    console.log('🔌 HTTP connection established');
});

io.engine.on('connection', (rawSocket) => {
    console.log('🔄 Socket.IO engine connection, waiting for handshake...');
});

io.on('connection', (socket) => {
    const userId = socket.handshake.auth?.userId || socket.handshake.query?.userId;
    console.log(`✅ User ${userId} connected (socket ID: ${socket.id})`);
    console.log('   Handshake auth:', socket.handshake.auth);

    // Store user
    users.set(userId, { socketId: socket.id, location: null });
    socket.join('tracking');

    // Notify others
    socket.to('tracking').emit('user:online', { userId });

    // Send existing online users' locations
    const locations = [];
    for (let [uid, data] of users.entries()) {
        if (uid !== userId && data.location) {
            locations.push({ userId: uid, ...data.location });
        }
    }
    socket.emit('sync:online-users', { locations });

    socket.on('location:update', (data) => {
        console.log(`📍 Location update from ${userId}:`, data);
        const userData = users.get(userId);
        if (userData) userData.location = data;
        socket.to('tracking').emit('location:update', { userId, ...data });
    });

    socket.on('disconnect', (reason) => {
        console.log(`❌ User ${userId} disconnected: ${reason}`);
        users.delete(userId);
        socket.to('tracking').emit('user:offline', { userId });
    });
});

const users = new Map();

server.listen(3000, '0.0.0.0', () => {
    console.log('Server running on port 3000 (0.0.0.0)');
});