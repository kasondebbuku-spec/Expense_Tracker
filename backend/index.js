require('dotenv').config({ quiet: true });
const express = require('express');
const cors    = require('cors');
const helmet  = require('helmet');
const morgan  = require('morgan');

const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('./docs/swagger.yaml');

const { errorHandler } = require('./app/middleware/errorHandler');

const authRoutes    = require('./app/routes/authRoutes');
const expenseRoutes = require('./app/routes/expenseRoutes');
const reportRoutes  = require('./app/routes/reportRoutes');
const budgetRoutes  = require('./app/routes/budgetRoutes');

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*' }));
app.use(express.json());
app.use(morgan('dev'));

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/api/auth',     authRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/reports',  reportRoutes);
app.use('/api/budgets',  budgetRoutes);

app.get('/docs.json', (req, res) => {
  res.json(swaggerDocument);
});

app.get('/', (req, res) => {
  res.send('Expense Tracker API is running');
});

app.get('/health', (_req, res) =>
  res.json({ status: 'ok', timestamp: new Date() })
);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Expense Tracker API running on port ${PORT}`)
);

module.exports = app;
