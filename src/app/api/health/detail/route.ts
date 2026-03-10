import { NextResponse } from 'next/server';
import db from '@/db';
import redis from '@/db/redis';

interface DatabaseStats {
  totalCount: number;
  idleCount: number;
  waitingCount: number;
  activeConnections?: number;
}

interface RedisStats {
  connected: boolean;
  dbSize: number;
  usedMemory: string;
  connectedClients: string;
}

/**
 * Detailed health check with extended information
 * Useful for debugging and monitoring
 */
export async function GET() {
  const details: Record<string, unknown> = {
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    version: process.env.npm_package_version || '0.1.0',
    node: {
      version: process.version,
      platform: process.platform,
      arch: process.arch,
      uptime: process.uptime(),
      memory: process.memoryUsage(),
    },
  };

  // Database details
  try {
    const dbHealthy = await db.isHealthy();
    const dbStats = await db.getStats() as DatabaseStats;
    details['database'] = {
      connected: dbHealthy,
      pool: {
        total: dbStats.totalCount,
        idle: dbStats.idleCount,
        waiting: dbStats.waitingCount,
        active: dbStats.activeConnections,
      },
    };
  } catch (error) {
    details['database'] = {
      connected: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }

  // Redis details
  try {
    const redisHealthy = await redis.isHealthy();
    const redisStats = await redis.getStats() as RedisStats;
    details['redis'] = {
      connected: redisHealthy,
      dbSize: redisStats.dbSize,
      usedMemory: redisStats.usedMemory,
      connectedClients: redisStats.connectedClients,
    };
  } catch (error) {
    details['redis'] = {
      connected: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }

  // Environment variable check (non-sensitive)
  details['config'] = {
    hasDatabaseUrl: !!process.env.DATABASE_URL,
    hasRedisUrl: !!process.env.REDIS_URL,
    hasLinkedInClientId: !!process.env.LINKEDIN_CLIENT_ID,
    hasLinkedInClientSecret: !!process.env.LINKEDIN_CLIENT_SECRET,
    hasNextAuthSecret: !!process.env.NEXTAUTH_SECRET,
  };

  return NextResponse.json(details);
}

export const dynamic = 'force-dynamic';