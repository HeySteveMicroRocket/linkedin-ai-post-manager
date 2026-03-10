import { NextResponse } from 'next/server';
import db from '@/db';
import redis from '@/db/redis';

/**
 * Readiness probe for container orchestration
 * Returns 200 only if all critical services are ready
 */
export async function GET() {
  try {
    // Check if database is ready
    const dbReady = await db.isHealthy();
    if (!dbReady) {
      return NextResponse.json(
        { status: 'not ready', reason: 'database unavailable' },
        { status: 503 }
      );
    }

    // Check if Redis is ready
    const redisReady = await redis.isHealthy();
    if (!redisReady) {
      return NextResponse.json(
        { status: 'not ready', reason: 'redis unavailable' },
        { status: 503 }
      );
    }

    return NextResponse.json({ status: 'ready' }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { 
        status: 'not ready', 
        reason: error instanceof Error ? error.message : 'unknown error' 
      },
      { status: 503 }
    );
  }
}

export const dynamic = 'force-dynamic';