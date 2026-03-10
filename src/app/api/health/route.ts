import { NextResponse } from 'next/server';
import db from '@/db';
import redis from '@/db/redis';

interface HealthStatus {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string;
  environment: string;
  version: string;
  uptime: number;
  checks: {
    database: {
      status: 'ok' | 'error';
      latency?: number;
      message?: string;
    };
    redis: {
      status: 'ok' | 'error';
      latency?: number;
      message?: string;
    };
  };
}

// Track start time for uptime calculation
const startTime = Date.now();

export async function GET() {
  const healthStatus: HealthStatus = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    version: process.env.npm_package_version || '0.1.0',
    uptime: Math.floor((Date.now() - startTime) / 1000),
    checks: {
      database: { status: 'error' },
      redis: { status: 'error' },
    },
  };

  // Check database health
  try {
    const dbStart = Date.now();
    const dbHealthy = await db.isHealthy();
    const dbLatency = Date.now() - dbStart;
    
    healthStatus.checks.database = {
      status: dbHealthy ? 'ok' : 'error',
      latency: dbLatency,
      message: dbHealthy ? undefined : 'Database query failed',
    };
  } catch (error) {
    healthStatus.checks.database = {
      status: 'error',
      message: error instanceof Error ? error.message : 'Unknown database error',
    };
  }

  // Check Redis health
  try {
    const redisStart = Date.now();
    const redisHealthy = await redis.isHealthy();
    const redisLatency = Date.now() - redisStart;
    
    healthStatus.checks.redis = {
      status: redisHealthy ? 'ok' : 'error',
      latency: redisLatency,
      message: redisHealthy ? undefined : 'Redis ping failed',
    };
  } catch (error) {
    healthStatus.checks.redis = {
      status: 'error',
      message: error instanceof Error ? error.message : 'Unknown Redis error',
    };
  }

  // Determine overall status
  const allChecksOk = 
    healthStatus.checks.database.status === 'ok' && 
    healthStatus.checks.redis.status === 'ok';
  
  const someChecksOk = 
    healthStatus.checks.database.status === 'ok' || 
    healthStatus.checks.redis.status === 'ok';

  if (allChecksOk) {
    healthStatus.status = 'healthy';
  } else if (someChecksOk) {
    healthStatus.status = 'degraded';
  } else {
    healthStatus.status = 'unhealthy';
  }

  // Return appropriate HTTP status code
  const httpStatus = healthStatus.status === 'healthy' ? 200 
    : healthStatus.status === 'degraded' ? 200 
    : 503;

  return NextResponse.json(healthStatus, { status: httpStatus });
}

export const dynamic = 'force-dynamic';