import 'reflect-metadata';
import express, { Express } from 'express';
import routeRoutes from '@adapters/inbound/http/routes/routeRoutes';
import complianceRoutes from '@adapters/inbound/http/routes/complianceRoutes';
import bankingRoutes from '@adapters/inbound/http/routes/bankingRoutes';
import poolingRoutes from '@adapters/inbound/http/routes/poolingRoutes';

const app: Express = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS headers
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
    return;
  }
  next();
});

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/routes', routeRoutes);
app.use('/api/compliance', complianceRoutes);
app.use('/api/banking', bankingRoutes);
app.use('/api/pools', poolingRoutes);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Error handler
app.use((err: any, _req: any, res: any) => {
  console.error(err);
  res.status(err.statusCode || 500).json({ error: err.message || 'Internal Server Error' });
});

export default app;
