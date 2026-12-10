
import mongoose from 'mongoose';

export const connection = async () => {
    try {
        console.log(process.env.MONGO_URI);
        await mongoose.connect(process.env.MONGO_URI)

        console.log('MongoDB Connected Successfully');
    } catch (error) {
        console.error('MongoDB Connection Failed:');
        console.error(error);
        console.error('Detailed reason:', error.reason);
        throw error;
    }
};
