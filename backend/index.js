const express = require('express');
const cors = require('cors');
const pool = require('./config/db');
const dashboardRoutes = require('./routes/dashboardRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(express.json());
app.use(cors({
  origin: '*',
  credentials: true
}));

// Routes
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/transactions', transactionRoutes); // Add this
// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend connected successfully!' });
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
