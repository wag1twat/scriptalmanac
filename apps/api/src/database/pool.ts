import { Pool } from 'pg'

export function createPool() {
  if (!process.env.DATABASE_URL) throw new Error('Укажите DATABASE_URL в .env')
  return new Pool({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 5000 })
}
