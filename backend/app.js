const express = require('express');
const cors    = require('cors');
const helmet  = require('helmet');
const morgan  = require('morgan');

const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');

const { errorHandler } = require('./app/middleware/errorHandler');
const { notFound } = require('./app/middleware/notFound');
const { requestId } = require('./app/middleware/requestId');

const authRoutes    = require('./app/routes/authRoutes');
const expenseRoutes = require('./app/routes/expenseRoutes');
const reportRoutes  = require('./app/routes/reportRoutes');
const budgetRoutes  = require('./app/routes/budgetRoutes');
const metaRoutes    = require('./app/routes/metaRoutes');
const pool = require('./config/db');

const swaggerDocument = YAML.load(path.join(__dirname, 'docs/swagger.yaml'));

// Application factory: builds a configured Express app without listening.
// Lets tests import the app without binding a port.
const createApp = () => {
  const app = express();

  app.use(requestId);
  app.use(helmet());
  app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*' }));
  app.use(express.json({ limit: '16kb' }));
  app.use(morgan('dev'));

  app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
  app.get('/docs.json', (_req, res) => res.json(swaggerDocument));

  app.use('/api/auth',     authRoutes);
  app.use('/api/expenses', expenseRoutes);
  app.use('/api/reports',  reportRoutes);
  app.use('/api/budgets',  budgetRoutes);
  app.use('/api/meta',     metaRoutes);

  app.get('/', (_req, res) => {
    res.json({ name: 'Expense Tracker API', docs: '/docs', health: '/health' });
  });

  app.get('/health', async (_req, res) => {
    let db = 'unknown';
    try {
      await pool.query('SELECT 1');
      db = 'up';
    } catch {
      db = 'down';
    }
    const ok = db === 'up';
    res.status(ok ? 200 : 503).json({
      status: ok ? 'ok' : 'degraded',
      db,
      timestamp: new Date().toISOString(),
    });
  });

  app.use(notFound);
  app.use(errorHandler);

  return app;
};

module.exports = { createApp };
