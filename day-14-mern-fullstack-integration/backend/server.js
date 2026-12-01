require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({ error: err.message || 'Server error' });
});

connectDB()
  .then(() => app.listen(PORT, () => console.log(`Backend listening on http://localhost:${PORT}`)))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
