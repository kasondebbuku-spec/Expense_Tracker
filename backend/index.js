require('dotenv').config({ quiet: true });
const { createApp } = require('./app');

const app = createApp();

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () =>
    console.log(`Expense Tracker API running on port ${PORT}`)
  );
}

module.exports = app;
