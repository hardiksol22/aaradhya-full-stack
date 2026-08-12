const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allows frontend to make requests to this backend
app.use(express.json()); // Parses incoming JSON requests

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB successfully'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Basic Health Check Route
app.get('/', (req, res) => {
  res.send('India Temple Heritage API is running!');
});

// Import Routes
const templeRoutes = require('./routes/templeRoutes');
const authRoutes = require('./routes/authRoutes'); // 👈 Authentication Routes Added
const userRoutes = require('./routes/userRoutes'); // 👈 User Data Routes Added

// Mount Routes
app.use('/api/temples', templeRoutes);
app.use('/api/auth', authRoutes); // 👈 Auth API mounted at /api/auth
app.use('/api/users', userRoutes); // 👈 User API mounted at /api/users

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});