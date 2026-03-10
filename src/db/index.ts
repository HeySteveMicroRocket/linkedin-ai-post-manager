/**
 * Database connection module for LinkedIn AI Post Manager
 * Uses PostgreSQL with connection pooling for development and production
 */

import { Pool, PoolClient, QueryResult, QueryResultRow } from 'pg';

// Database configuration
const databaseConfig = {
  connectionString: process.env.DATABASE_URL,
  // SSL configuration for production
  ssl: process.env.NODE_ENV === 'production' 
    ? { rejectUnauthorized: false }
    : false,
  // Connection pool settings
  max: parseInt(process.env.DB_POOL_MAX || '10', 10),
  idleTimeoutMillis: parseInt(process.env.DB_IDLE_TIMEOUT || '30000', 10),
  connectionTimeoutMillis: parseInt(process.env.DB_CONNECTION_TIMEOUT || '2000', 10),
};

// Create a connection pool
const pool = new Pool(databaseConfig);

// Handle pool errors
pool.on('error', (err) => {
  console.error('Unexpected error on idle database client:', err);
  process.exit(-1);
});

/**
 * Execute a query with the connection pool
 */
export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<T>> {
  const start = Date.now();
  const result = await pool.query<T>(text, params);
  const duration = Date.now() - start;
  
  if (process.env.NODE_ENV === 'development') {
    console.log('Executed query', { text: text.substring(0, 100), duration, rows: result.rowCount });
  }
  
  return result;
}

/**
 * Get a client from the pool for transactions
 */
export async function getClient(): Promise<PoolClient> {
  return pool.connect();
}

/**
 * Execute a transaction with automatic commit/rollback
 */
export async function transaction<T>(
  callback: (client: PoolClient) => Promise<T>
): Promise<T> {
  const client = await getClient();
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

/**
 * Check if the database is connected and healthy
 */
export async function isHealthy(): Promise<boolean> {
  try {
    const result = await query<{ health: number }>('SELECT 1 as health');
    return result.rows[0]?.health === 1;
  } catch (error) {
    console.error('Database health check failed:', error);
    return false;
  }
}

/**
 * Get database connection statistics
 */
export async function getStats() {
  const poolStats = {
    totalCount: pool.totalCount,
    idleCount: pool.idleCount,
    waitingCount: pool.waitingCount,
  };
  
  try {
    const connectionsResult = await query<{ count: string }>(
      'SELECT count(*) FROM pg_stat_activity WHERE datname = current_database()'
    );
    return {
      ...poolStats,
      activeConnections: parseInt(connectionsResult.rows[0]?.count || '0', 10),
    };
  } catch {
    return poolStats;
  }
}

/**
 * Close the connection pool (useful for graceful shutdown)
 */
export async function close(): Promise<void> {
  await pool.end();
}

// Export the pool for advanced use cases
export { pool };

// Default export
export default {
  query,
  getClient,
  transaction,
  isHealthy,
  getStats,
  close,
  pool,
};