import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';

if (process.env.NODE_ENV !== 'production') {
  dotenv.config({ path: path.resolve(__dirname, '../.env') });
}

const connectionString = process.env.MYSQL_PUBLIC_URL || process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('MYSQL_PUBLIC_URL ou DATABASE_URL não definida');
}

const url = new URL(connectionString);

const database = mysql.createPool({
  host: url.hostname,
  port: Number(url.port) || 4000,
  user: decodeURIComponent(url.username),
  password: decodeURIComponent(url.password),
  database: url.pathname.replace(/^\//, '') || 'AgroFamilia',
  waitForConnections: true,
  connectionLimit: 10,
  ssl: {
    minVersion: 'TLSv1.2',
    rejectUnauthorized: true,
  },
});

export default database;
