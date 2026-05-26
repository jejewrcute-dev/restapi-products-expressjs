const db = require('../db');

exports.getProducts = async (req, res, next) => {
  try {
    const pool = db.getPool();
    const [rows] = await pool.query('SELECT * FROM products');
    res.json({ success: true, data: rows });
  } catch (err) {
    next(err);
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    const { name, price, stock, category } = req.body;
    if (!name || price == null || stock == null) {
      return res.status(400).json({ success: false, message: 'Missing required fields: name, price, stock' });
    }

    const pool = db.getPool();
    const [result] = await pool.query(
      'INSERT INTO products (name, price, stock, category) VALUES (?, ?, ?, ?)',
      [name, price, stock, category || null]
    );

    const insertedId = result.insertId;
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [insertedId]);
    res.status(201).json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { price, stock } = req.body;

    if (price == null && stock == null) {
      return res.status(400).json({ success: false, message: 'Provide price or stock to update' });
    }

    const pool = db.getPool();
    const [result] = await pool.query(
      'UPDATE products SET price = COALESCE(?, price), stock = COALESCE(?, stock) WHERE id = ?',
      [price, stock, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    next(err);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const pool = db.getPool();
    const [result] = await pool.query('DELETE FROM products WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) {
    next(err);
  }
};
