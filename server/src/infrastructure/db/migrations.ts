import fs from 'fs';
import path from 'path';
import pool from '@infrastructure/db/pool';

async function runMigrations() {
  const client = await pool.connect();
  try {
    console.log('🔄 Running database migrations...\n');

    const migrationsDir = path.join(__dirname, '../../../migrations');
    const migrationFiles = fs
      .readdirSync(migrationsDir)
      .filter((f) => f.endsWith('.sql'))
      .sort();

    for (const file of migrationFiles) {
      const filePath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(filePath, 'utf-8');

      console.log(`  ✓ Executing ${file}...`);
      await client.query(sql);
    }

    console.log('\n✅ All migrations completed successfully!\n');
  } catch (error) {
    console.error('❌ Migration failed:', error);
    throw error;
  } finally {
    client.release();
  }
}

export default runMigrations;
