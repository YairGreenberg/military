// server/src/app.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import complaintsRoutes from './routes/complaints.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', complaintsRoutes);

// Global Error Handler
app.use(errorHandler);

export default app;