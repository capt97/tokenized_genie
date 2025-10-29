const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// GET /api/dashboard/kpis
router.get('/kpis', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM dashboard_kpis ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch KPIs' });
  }
});

// GET /api/dashboard/live-threats
router.get('/live-threats', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM live_threats ORDER BY created_at DESC LIMIT 15'
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch live threats' });
  }
});

// GET /api/dashboard/performance-data
router.get('/performance-data', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM performance_data ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch performance data' });
  }
});

// GET /api/dashboard/funnel-data
router.get('/funnel-data', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM funnel_data ORDER BY display_order');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch funnel data' });
  }
});

// GET /api/dashboard/fpr-trend
router.get('/fpr-trend', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM fpr_trend ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch FPR trend' });
  }
});

// GET /api/dashboard/fraud-type-trends
router.get('/fraud-type-trends', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM fraud_type_trends ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch fraud type trends' });
  }
});

// GET /api/dashboard/time-to-detection
router.get('/time-to-detection', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM time_to_detection ORDER BY display_order');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch time to detection data' });
  }
});

// GET /api/dashboard/model-metrics
router.get('/model-metrics', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM model_metrics ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch model metrics' });
  }
});

// GET /api/dashboard/cost-data
router.get('/cost-data', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM cost_data ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch cost data' });
  }
});

// GET /api/dashboard/geographic-data
router.get('/geographic-data', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM geographic_data ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch geographic data' });
  }
});

// GET /api/dashboard/operational-metrics
router.get('/operational-metrics', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM operational_metrics ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch operational metrics' });
  }
});

module.exports = router;
