const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const errorMiddleware = require('./middleware/errorMiddleware');

const {
  GLOBAL_RATE_LIMIT_WINDOW_MS,
  GLOBAL_REQUEST_PER_MINUTE,
  MORGAN_CONFIG,
} = require('./constants/app');

const app = express();

// Middlewares for app settings
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CORS Setup - configured for SPA with credentials
app.use(
  cors({
    origin: (origin, callback) => callback(null, true),
    credentials: true,
    exposedHeaders: ['Authorization'],
  })
);

// logging
app.use(morgan(MORGAN_CONFIG));

// global rate Limiter
const limiter = rateLimit({
  windowMs: GLOBAL_RATE_LIMIT_WINDOW_MS,
  max: GLOBAL_REQUEST_PER_MINUTE,
  message: 'Too many requests from this IP, please try again later',
  statusCode: 429,
});

app.use(limiter);

// Base route
app.get('/', (req, res) => response(res, 200, 'Revital API is running'));

// 404
app.use((req, res) => response(res, 404, 'Route not found'));

// Error handler
app.use(errorMiddleware);

module.exports = app;
