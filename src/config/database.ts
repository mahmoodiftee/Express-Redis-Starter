import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://mongo:27017/taskmanager');
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error('connection error:', error);
    }
};