const express = require('express');
const client = require('prom-client');

const register = new client.Registry();
client.collectDefaultMetrics({ register });

const httpRequestsTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Общее количество HTTP-запросов к приложению',
  labelNames: ['method', 'route', 'status_code'],
  registers: [register]
});

function createApp() {
  const app = express();

  // Счётчик http_requests_total инкрементируется на каждый ответ сервера
  app.use((req, res, next) => {
    res.on('finish', () => {
      httpRequestsTotal.inc({
        method: req.method,
        route: req.path,
        status_code: res.statusCode
      });
    });
    next();
  });

  app.get('/', (req, res) => {
    res.status(200).send('DevOps Final Project');
  });

  app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  app.get('/metrics', async (req, res) => {
    res.set('Content-Type', register.contentType);
    res.status(200).send(await register.metrics());
  });

  return app;
}

module.exports = { createApp };
