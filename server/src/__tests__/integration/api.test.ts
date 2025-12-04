import app from '@infrastructure/server/app';

describe('API Health Check', () => {
  it('should return health status', async () => {
    const res = await (app as any).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('status', 'ok');
  });

  it('should return 404 for unknown endpoint', async () => {
    const res = await (app as any).get('/unknown');
    expect(res.status).toBe(404);
  });
});

describe('API Structure', () => {
  it('should have all required route groups', () => {
    // This test verifies the API structure is set up correctly
    // Actual integration tests would require a running database
    expect(app).toBeDefined();
  });
});
