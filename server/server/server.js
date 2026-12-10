
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';

import { connection } from './Database.js';
import aiRoutes from './ai/routes.js';
import { initializeSocket } from './ai/socket.js';
import logger from './logger.js';

import StudentRouter from './Routers/StudentRouter.js';

dotenv.config();

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true
}));

app.use(express.json());

app.use('/api/student', StudentRouter);

app.use('/api/chat', aiRoutes);

const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST'],
        credentials: true
    }
});

initializeSocket(io);

app.get('/', (req, res) => {
    logger.info('Home route accessed');

    res.send('ChatConnect Backend is Running!');
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {

    try {

        await connection();

        logger.info('MongoDB Connected Successfully');

        httpServer.listen(PORT, () => {

            logger.info(`Server running on port ${PORT}`);
            logger.info('Socket.IO is ready for connections');

        });

    } catch (error) {

        logger.error(`Server startup error: ${error.message}`);

    }

};

startServer();
