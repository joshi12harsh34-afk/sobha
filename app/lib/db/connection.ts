import { Pool, PoolClient } from 'pg';

// PostgreSQL connection pool
let pool: Pool | null = null;

export function getPool(): Pool {
  if (!pool) {
    pool = new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      database: process.env.DB_NAME || 'sobha',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || '',
      max: parseInt(process.env.DB_POOL_MAX || '20'), // Maximum number of clients in the pool
      idleTimeoutMillis: parseInt(process.env.DB_POOL_IDLE_TIMEOUT || '30000'),
      connectionTimeoutMillis: parseInt(process.env.DB_POOL_CONNECTION_TIMEOUT || '2000'),
    });

    // Handle pool errors
    pool.on('error', (err) => {
      console.error('Unexpected error on idle client', err);
    });
  }

  return pool;
}

export async function query(text: string, params?: any[]) {
  const pool = getPool();
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (error) {
    console.error('Database query error', { text, error });
    throw error;
  }
}

export async function getClient(): Promise<PoolClient> {
  const pool = getPool();
  return await pool.connect();
}

// Test database connection
export async function testConnection(): Promise<boolean> {
  try {
    const result = await query('SELECT NOW()');
    console.log('Database connected successfully');
    return true;
  } catch (error) {
    console.error('Database connection failed:', error);
    return false;
  }
}

// Check and create database if it doesn't exist
async function checkAndCreateDatabase(): Promise<boolean> {
  const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    database: 'postgres', // Connect to default postgres database
  };

  const targetDb = process.env.DB_NAME || 'sobha';
  const tempPool = new Pool(dbConfig);

  try {
    console.log(`Checking if database "${targetDb}" exists...`);
    const result = await tempPool.query(`SELECT 1 FROM pg_database WHERE datname = $1`, [targetDb]);

    if (result.rows.length === 0) {
      console.log(`Database "${targetDb}" does not exist. Attempting to create...`);
      await tempPool.query(`CREATE DATABASE "${targetDb}"`);
      console.log(`Database "${targetDb}" created successfully.`);
    } else {
      console.log(`Database "${targetDb}" already exists.`);
    }
    return true;
  } catch (err: any) {
    console.error('Error during database check/creation:', err.message);
    return false;
  } finally {
    await tempPool.end();
  }
}

// Initialize database schema
export async function initializeSchema(): Promise<void> {
  const dbName = process.env.DB_NAME || 'sobha';

  try {
    // Try a simple query to see if DB exists and is accessible
    await query('SELECT 1');
  } catch (error: any) {
    // 3D000 means database does not exist
    if (error.code === '3D000') {
      const created = await checkAndCreateDatabase();
      if (!created) {
        console.error(`FATAL: Could not create database "${dbName}".`);
        return;
      }
    } else {
      console.error('Database connection error:', error.message);
      return;
    }
  }

  try {
    console.log('Initializing schema tables and migrations...');

    // Create leads table if not exists
    await query(`
      CREATE TABLE IF NOT EXISTS leads (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255),
        phone VARCHAR(10) NOT NULL,
        project_interested VARCHAR(100) NOT NULL DEFAULT 'General',
        message TEXT,
        ip_address VARCHAR(45),
        user_agent TEXT,
        source VARCHAR(100) DEFAULT 'Website',
        status VARCHAR(20) DEFAULT 'new',
        submitted_count INTEGER DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create user_activity table if not exists
    await query(`
      CREATE TABLE IF NOT EXISTS user_activity (
        id SERIAL PRIMARY KEY,
        event_type VARCHAR(50) NOT NULL,
        event_name VARCHAR(255) NOT NULL,
        page_url TEXT NOT NULL,
        pathname VARCHAR(500),
        ip_address VARCHAR(45),
        user_agent TEXT,
        metadata JSONB,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Migration: Add missing columns to user_activity if table existed
    const userActivityColumns = [
      { name: 'search_params', type: 'TEXT' },
      { name: 'event_source_url', type: 'TEXT' },
      { name: 'fbp', type: 'VARCHAR(255)' },
      { name: 'fbc', type: 'VARCHAR(255)' },
      { name: 'user_name', type: 'VARCHAR(100)' },
      { name: 'user_email', type: 'VARCHAR(255)' },
      { name: 'user_phone', type: 'VARCHAR(20)' },
      { name: 'referrer', type: 'TEXT' }
    ];

    for (const col of userActivityColumns) {
      await query(`
        DO $$ 
        BEGIN 
          IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='user_activity' AND column_name='${col.name}') THEN
            ALTER TABLE user_activity ADD COLUMN ${col.name} ${col.type};
          END IF;
        END $$;
      `);
    }

    console.log('Database schema and migrations applied successfully');
  } catch (error: any) {
    console.error('Failed to initialize schema tables:', error.message);
  }
}

// Close the pool
export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
  }
}

// Automatically try to initialize schema on startup (in Node environment)
if (typeof window === 'undefined') {
  initializeSchema().catch(console.error);
}
