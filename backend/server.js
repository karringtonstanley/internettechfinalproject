const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

// Connect to Mongo
connectDB();

// Allow all origins 
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.send('Auto Parts Marketplace API is running');
});

// Parts API
app.use('/api/parts', require('./routes/partRoutes'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
