
import Message from './Message.js';
import logger from '../logger.js';

const onlineUsers = new Map();

export const initializeSocket = (io) => {

    io.on('connection', (socket) => {

        logger.info(`User connected: ${socket.id}`);

        socket.on('joinChat', async (username) => {

            if (!username || !username.trim()) return;

            socket.username = username.trim();

            socket.join('general');

            onlineUsers.set(socket.id, socket.username);

            io.to('general').emit(
                'onlineUsers',
                [...new Set(onlineUsers.values())]
            );

            logger.info(`${username} joined general chat`);

        });

        socket.on('sendMessage', async (data) => {

            try {

                if (!socket.username) return;

                const messageText = data?.message?.trim();

                if (!messageText) return;

                const newMessage = await Message.create({
                    username: socket.username,
                    message: messageText,
                    room: 'general'
                });

                io.to('general').emit(
                    'receiveMessage',
                    newMessage
                );

                logger.info(
                    `Message sent by ${socket.username}`
                );

            } catch (error) {

                logger.error(`Message error: ${error.message}`);

                socket.emit(
                    'chatError',
                    'Unable to send message'
                );

            }

        });

        socket.on('disconnect', () => {

            onlineUsers.delete(socket.id);

            io.to('general').emit(
                'onlineUsers',
                [...new Set(onlineUsers.values())]
            );

            logger.info(
                `User disconnected: ${socket.id}`
            );

        });

    });

};
