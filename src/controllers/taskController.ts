import { Request, Response } from 'express';
import Task from '../models/Task';
import { getCache, setCache, deleteCache } from '../utils/cache';

interface AuthRequest extends Request {
    userId?: string;
}

export const getTasks = async (req: AuthRequest, res: Response) => {
    try {
        const cacheKey = `tasks:${req.userId}`;

        const cachedTasks = await getCache(cacheKey);
        if (cachedTasks) {
            return res.json({ tasks: cachedTasks, fromCache: true });
        }

        const tasks = await Task.find({ userId: req.userId }).sort({ createdAt: -1 });

        await setCache(cacheKey, tasks, 600);

        res.json({ tasks, fromCache: false });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const getTaskById = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const cacheKey = `task:${req.userId}:${id}`;

        const cachedTask = await getCache(cacheKey);
        if (cachedTask) {
            return res.json({ task: cachedTask, fromCache: true });
        }

        const task = await Task.findOne({ _id: id, userId: req.userId });

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        await setCache(cacheKey, task, 600);

        res.json({ task, fromCache: false });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};


export const createTask = async (req: AuthRequest, res: Response) => {
    try {
        const { title, description, status } = req.body;

        const task = await Task.create({
            title,
            description,
            status: status || 'todo',
            userId: req.userId
        });

        await deleteCache(`tasks:${req.userId}`);

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const updateTask = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const { title, description, status } = req.body;

        const task = await Task.findOneAndUpdate(
            { _id: id, userId: req.userId },
            { title, description, status },
            { new: true }
        );

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        await deleteCache(`tasks:${req.userId}`);

        res.status(200).json({
            status: 200,
            task
        });

    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;

        const task = await Task.findOneAndDelete({ _id: id, userId: req.userId });

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        await deleteCache(`tasks:${req.userId}`);

        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};