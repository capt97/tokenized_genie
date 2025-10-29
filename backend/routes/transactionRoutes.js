const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// GET all transactions
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM transactions ORDER BY time DESC'
    );
    
    // Transform to match frontend interface
    const transactions = rows.map(row => ({
      id: row.id.toString(),
      time: new Date(row.time).toISOString().replace('T', ' ').substring(0, 19),
      tokenNumber: row.token_number,
      tokenType: row.token_type,
      location: row.location,
      merchant: row.merchant,
      merchantCategory: row.merchant_category,
      amount: parseFloat(row.amount),
      riskScore: row.risk_score,
      priority: row.priority
    }));

    res.json(transactions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

// GET transaction by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      'SELECT * FROM transactions WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    const row = rows[0];
    const transaction = {
      id: row.id.toString(),
      time: new Date(row.time).toISOString().replace('T', ' ').substring(0, 19),
      tokenNumber: row.token_number,
      tokenType: row.token_type,
      location: row.location,
      merchant: row.merchant,
      merchantCategory: row.merchant_category,
      amount: parseFloat(row.amount),
      riskScore: row.risk_score,
      priority: row.priority
    };

    res.json(transaction);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch transaction' });
  }
});

// GET transactions by priority
router.get('/priority/:priority', async (req, res) => {
  try {
    const { priority } = req.params;
    
    if (!['high', 'medium', 'low'].includes(priority)) {
      return res.status(400).json({ error: 'Invalid priority. Must be high, medium, or low' });
    }

    const [rows] = await pool.query(
      'SELECT * FROM transactions WHERE priority = ? ORDER BY time DESC',
      [priority]
    );

    const transactions = rows.map(row => ({
      id: row.id.toString(),
      time: new Date(row.time).toISOString().replace('T', ' ').substring(0, 19),
      tokenNumber: row.token_number,
      tokenType: row.token_type,
      location: row.location,
      merchant: row.merchant,
      merchantCategory: row.merchant_category,
      amount: parseFloat(row.amount),
      riskScore: row.risk_score,
      priority: row.priority
    }));

    res.json(transactions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch transactions by priority' });
  }
});

// GET transactions by risk score range
router.get('/risk/:min/:max', async (req, res) => {
  try {
    const { min, max } = req.params;
    
    const [rows] = await pool.query(
      'SELECT * FROM transactions WHERE risk_score BETWEEN ? AND ? ORDER BY risk_score DESC',
      [parseInt(min), parseInt(max)]
    );

    const transactions = rows.map(row => ({
      id: row.id.toString(),
      time: new Date(row.time).toISOString().replace('T', ' ').substring(0, 19),
      tokenNumber: row.token_number,
      tokenType: row.token_type,
      location: row.location,
      merchant: row.merchant,
      merchantCategory: row.merchant_category,
      amount: parseFloat(row.amount),
      riskScore: row.risk_score,
      priority: row.priority
    }));

    res.json(transactions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch transactions by risk score' });
  }
});

// GET transactions by merchant category
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    
    const [rows] = await pool.query(
      'SELECT * FROM transactions WHERE merchant_category = ? ORDER BY time DESC',
      [category]
    );

    const transactions = rows.map(row => ({
      id: row.id.toString(),
      time: new Date(row.time).toISOString().replace('T', ' ').substring(0, 19),
      tokenNumber: row.token_number,
      tokenType: row.token_type,
      location: row.location,
      merchant: row.merchant,
      merchantCategory: row.merchant_category,
      amount: parseFloat(row.amount),
      riskScore: row.risk_score,
      priority: row.priority
    }));

    res.json(transactions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch transactions by category' });
  }
});

module.exports = router;
