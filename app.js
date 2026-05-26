const express = require('express');
const productsRouter = require('./routes/products');
const db = require('./db');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/products', productsRouter);

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Not Found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, message: 'Internal Server Error', error: err.message });
});

(async () => {
  try {
    await db.init();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log('Database and tables ensured.');
    });
  } catch (err) {
    console.error('Failed to initialize application:', err.message);
    process.exit(1);
  }
})();
