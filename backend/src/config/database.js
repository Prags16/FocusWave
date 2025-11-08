import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pkg;

// Use DATABASE_URL if provided, otherwise build from individual config
let poolConfig;

if (process.env.DATABASE_URL) {
  // Use connection string if provided
  poolConfig = {
    connectionString: process.env.DATABASE_URL,
  };
} else {
  // Build configuration from individual environment variables
  poolConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    database: process.env.DB_NAME || 'focuswave',
    user: process.env.DB_USER || 'postgres',
  };

  // Handle password - only add if explicitly provided and not empty
  // For SCRAM authentication, password must be a non-empty string if provided
  const dbPassword = process.env.DB_PASSWORD;
  if (dbPassword && typeof dbPassword === 'string' && dbPassword.trim().length > 0) {
    poolConfig.password = dbPassword.trim();
  }
  // If password is not provided, we omit it (for trust auth or .pgpass file)
}

const pool = new Pool({
  ...poolConfig,
  max: 10,
  idleTimeoutMillis: 10000,
  connectionTimeoutMillis: 2000,
  statement_timeout: 5000,
  query_timeout: 5000,
});

// Test connection
pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL database');
});

pool.on('error', (err) => {
  console.error('❌ Database connection error:', err);
});

// Test connection on startup
pool.query('SELECT NOW()').then(() => {
  console.log('✅ Database connection test successful');
}).catch((err) => {
  console.error('❌ Database connection test failed:', err);
});

export default pool;

