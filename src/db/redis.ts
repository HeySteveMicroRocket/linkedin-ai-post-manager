/**
 * Redis connection module for LinkedIn AI Post Manager
 * Provides caching and session management
 */

import Redis from 'ioredis';

// Redis configuration
const redisConfig = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379', 10),
  password: process.env.REDIS_PASSWORD || undefined,
  db: parseInt(process.env.REDIS_DB || '0', 10),
  // Retry strategy for connection failures
  retryStrategy: (times: number) => {
    if (times > 3) {
      console.error('Redis connection failed after 3 retries');
      return null; // Stop retrying
    }
    const delay = Math.min(times * 200, 2000);
    return delay;
  },
  // Connection timeout
  connectTimeout: 10000,
  // Enable offline queue
  enableOfflineQueue: true,
  // Max retries for commands
  maxRetriesPerRequest: 3,
};

// Parse REDIS_URL if provided (takes precedence over individual settings)
const redisUrl = process.env.REDIS_URL;
const redis: Redis = redisUrl 
  ? new Redis(redisUrl, {
      retryStrategy: redisConfig.retryStrategy,
      connectTimeout: redisConfig.connectTimeout,
      enableOfflineQueue: redisConfig.enableOfflineQueue,
      maxRetriesPerRequest: redisConfig.maxRetriesPerRequest,
    })
  : new Redis(redisConfig);

// Handle Redis events
redis.on('connect', () => {
  console.log('Redis: Connecting...');
});

redis.on('ready', () => {
  console.log('Redis: Ready');
});

redis.on('error', (error) => {
  console.error('Redis error:', error);
});

redis.on('close', () => {
  console.log('Redis: Connection closed');
});

redis.on('reconnecting', () => {
  console.log('Redis: Reconnecting...');
});

/**
 * Check if Redis is connected and healthy
 */
export async function isHealthy(): Promise<boolean> {
  try {
    const result = await redis.ping();
    return result === 'PONG';
  } catch (error) {
    console.error('Redis health check failed:', error);
    return false;
  }
}

/**
 * Get a value from Redis
 */
export async function get<T = unknown>(key: string): Promise<T | null> {
  const value = await redis.get(key);
  if (!value) return null;
  
  try {
    return JSON.parse(value) as T;
  } catch {
    return value as unknown as T;
  }
}

/**
 * Set a value in Redis with optional TTL
 */
export async function set(
  key: string,
  value: unknown,
  ttlSeconds?: number
): Promise<void> {
  const serialized = typeof value === 'string' ? value : JSON.stringify(value);
  
  if (ttlSeconds) {
    await redis.setex(key, ttlSeconds, serialized);
  } else {
    await redis.set(key, serialized);
  }
}

/**
 * Delete a key from Redis
 */
export async function del(key: string): Promise<void> {
  await redis.del(key);
}

/**
 * Delete multiple keys matching a pattern
 */
export async function delPattern(pattern: string): Promise<number> {
  const keys = await redis.keys(pattern);
  if (keys.length === 0) return 0;
  await redis.del(...keys);
  return keys.length;
}

/**
 * Check if a key exists
 */
export async function exists(key: string): Promise<boolean> {
  const result = await redis.exists(key);
  return result === 1;
}

/**
 * Set expiry on a key
 */
export async function expire(key: string, ttlSeconds: number): Promise<boolean> {
  const result = await redis.expire(key, ttlSeconds);
  return result === 1;
}

/**
 * Get TTL of a key in seconds
 */
export async function ttl(key: string): Promise<number> {
  return redis.ttl(key);
}

/**
 * Increment a counter
 */
export async function incr(key: string): Promise<number> {
  return redis.incr(key);
}

/**
 * Decrement a counter
 */
export async function decr(key: string): Promise<number> {
  return redis.decr(key);
}

/**
 * Add to a set
 */
export async function sadd(key: string, ...members: string[]): Promise<number> {
  return redis.sadd(key, ...members);
}

/**
 * Get all members of a set
 */
export async function smembers(key: string): Promise<string[]> {
  return redis.smembers(key);
}

/**
 * Remove from a set
 */
export async function srem(key: string, ...members: string[]): Promise<number> {
  return redis.srem(key, ...members);
}

/**
 * Get Redis connection statistics
 */
export async function getStats() {
  try {
    const info = await redis.info();
    const dbSize = await redis.dbsize();
    
    // Parse memory usage from INFO
    const memoryMatch = info.match(/used_memory_human:(\S+)/);
    const connectedClientsMatch = info.match(/connected_clients:(\d+)/);
    
    return {
      connected: redis.status === 'ready',
      dbSize,
      usedMemory: memoryMatch?.[1] || 'unknown',
      connectedClients: connectedClientsMatch?.[1] || 'unknown',
    };
  } catch {
    return {
      connected: redis.status === 'ready',
      dbSize: 0,
      usedMemory: 'unknown',
      connectedClients: 'unknown',
    };
  }
}

/**
 * Close the Redis connection (useful for graceful shutdown)
 */
export async function close(): Promise<void> {
  await redis.quit();
}

// Export the Redis client for advanced use cases
export { redis };

// Default export
export default {
  isHealthy,
  get,
  set,
  del,
  delPattern,
  exists,
  expire,
  ttl,
  incr,
  decr,
  sadd,
  smembers,
  srem,
  getStats,
  close,
  redis,
};