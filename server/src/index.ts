import app from '@infrastructure/server/app';
import pool from '@infrastructure/db/pool';
import runMigrations from '@infrastructure/db/migrations';

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Run database migrations
    await runMigrations();

    // Test database connection
    const result = await pool.query('SELECT NOW()');
    console.log('✓ Database connected at:', result.rows[0].now);

    // Start server
    app.listen(PORT, () => {
      console.log(`\n🚀 Server running on http://localhost:${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/health`);
      console.log('\nAPI Endpoints:');
      console.log(`  GET  /api/routes`);
      console.log(`  POST /api/routes/:routeId/baseline`);
      console.log(`  GET  /api/routes/comparison`);
      console.log(`  POST /api/compliance/cb`);
      console.log(`  GET  /api/compliance/adjusted-cb`);
      console.log(`  POST /api/banking/surplus`);
      console.log(`  POST /api/banking/apply`);
      console.log(`  POST /api/pools\n`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
