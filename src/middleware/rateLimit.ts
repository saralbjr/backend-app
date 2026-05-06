// src/middleware/rateLimit.middleware.ts
import { Request, Response, NextFunction } from 'express';
import redis from '../lib/redis';

interface RateLimitOptions {
    windowMs: number;   // time window in seconds
    max: number;        // max requests per window
}

export const rateLimit = (options: RateLimitOptions) => {
    return async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        const ip = req.ip || req.socket.remoteAddress || 'unknown';
        const key = `rate:${ip}:${req.path}`;

        // increment counter for this IP
        const count = await redis.incr(key);

        if (count === 1) {
            // first request — set expiry
            await redis.expire(key, options.windowMs);
        }

        // set headers so client knows their limit
        res.setHeader('X-RateLimit-Limit', options.max);
        res.setHeader('X-RateLimit-Remaining', Math.max(0, options.max - count));

        if (count > options.max) {
            res.status(429).json({
                message: 'Too many requests. Try again later.',
            });
            return;
        }

        next();
    };
};