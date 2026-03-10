import { NextResponse } from 'next/server';

/**
 * Liveness probe for container orchestration
 * Returns 200 if the application process is running
 * This is a simple check without external dependencies
 */
export async function GET() {
  return NextResponse.json({ status: 'alive' }, { status: 200 });
}

export const dynamic = 'force-dynamic';