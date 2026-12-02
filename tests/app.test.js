const request = require('supertest');
const { createApp } = require('../src/app');

const app = createApp();

describe('DevOps Final Project', () => {
  test('GET / возвращает 200 и строку DevOps Final Project', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.text).toBe('DevOps Final Project');
  });

  test('GET /health возвращает 200 и JSON { status: ok }', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  test('GET /metrics отдаёт метрики Prometheus: дефолтные + http_requests_total', async () => {
    await request(app).get('/');
    await request(app).get('/health');
    const response = await request(app).get('/metrics');
    expect(response.status).toBe(200);
    expect(response.text).toContain('# HELP http_requests_total');
    expect(response.text).toContain('http_requests_total{method="GET",route="/",status_code="200"}');
    expect(response.text).toContain('nodejs_version_info');
  });
});
