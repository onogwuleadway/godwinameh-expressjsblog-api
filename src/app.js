import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import postRoutes from './routes/postRoutes.js';
import errorHandler from './middleware/errorMiddleware.js';
import { securityMiddleware } from './middleware/security.js';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';

dotenv.config(); // Must be at the top

const app = express();

// ==========================
// Environment check
// ==========================
const NODE_ENV = process.env.NODE_ENV || 'development';
console.log(`Environment: ${NODE_ENV}`);

// ==========================
// Check .env variables
// ==========================
if (!process.env.MONGO_URI) {
  console.error('Error: MONGO_URI not defined in .env');
  process.exit(1);
}

// ==========================
// Connect to MongoDB
// ==========================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log(`MongoDB connected (${NODE_ENV})`))
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// ==========================
// Middleware
// ==========================
app.use(express.json());

// Security Middleware
securityMiddleware(app);

// ==========================
// Routes
// ==========================
app.get('/', (req, res) => {
  res.send('Blog API running successfully!');
});

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

// Error Handling Middleware
app.use(errorHandler);

// Swagger Documentation
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ==========================
// Start Server
// ==========================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Export app for testing
export default app;
