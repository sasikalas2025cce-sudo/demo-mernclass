import app from "../app.js";
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import aiRoutes from './ai/routes.js';
import StudentRouter from './Routers/StudentRouter.js';
import logger from './logger.js';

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

app.get('/', (req, res) => {
    logger.info('Home route accessed');
    res.send('ChatConnect Backend is Running!');
});

export default app;