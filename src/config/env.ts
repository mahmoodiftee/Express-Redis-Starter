import dotenv from 'dotenv';

dotenv.config();

if (!process.env.REDIS_URL) {
    console.warn('REDIS_URL not found in environment');
}
