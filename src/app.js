const express = require('express');

function createApp() {
  const app = express();

  app.get('/', (req, res) => {
    res.status(200).send('DevOps Final Project');
  });

  app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  return app;
}

module.exports = { createApp };
