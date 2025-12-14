import { redisClient } from '../config/redis';

export const getCache = async (key: string) => {
    try {
        const data = await redisClient.get(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Redis GET error:', error);
        return null;
    }
};

export const setCache = async (key: string, data: any, ttl: number = 3600) => {
    try {
        await redisClient.setEx(key, ttl, JSON.stringify(data));
    } catch (error) {
        console.error('Redis SET error:', error);
    }
};

export const deleteCache = async (key: string) => {
    try {
        await redisClient.del(key);
    } catch (error) {
        console.error('Redis DELETE error:', error);
    }
};