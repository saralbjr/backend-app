// src/lib/cache.ts
import redis from './redis';

// get from cache or fetch from source
export const getOrSet = async <T>(
    key: string,           // cache key
    fetchFn: () => Promise<T>,  // function to call if cache miss
    ttl: number = 60       // time to live in seconds
): Promise<T> => {
    // try cache first
    const cached = await redis.get(key);
    if (cached) {
        console.log(`Cache HIT: ${key}`);
        return JSON.parse(cached) as T;
    }

    // cache miss — fetch fresh data
    console.log(`Cache MISS: ${key}`);
    const data = await fetchFn();

    // store in cache with expiry
    await redis.setex(key, ttl, JSON.stringify(data));
    return data;
};

// invalidate cache (call after mutations)
export const invalidate = async (key: string): Promise<void> => {
    await redis.del(key);
};

// invalidate all keys matching a pattern
export const invalidatePattern = async (pattern: string): Promise<void> => {
    const keys = await redis.keys(pattern);
    if (keys.length > 0) await redis.del(...keys);
};