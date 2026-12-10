
import express from 'express';
import Message from './Message.js';

const router = express.Router();

router.get('/messages', async (req, res) => {
    try {
        const messages = await Message.find({
            room: 'general'
        })
        .sort({ createdAt: 1 })
        .limit(100);

        res.status(200).json({
            success: true,
            messages
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;
