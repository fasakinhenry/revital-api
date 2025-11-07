require('dotenv').config();
const http = require('http');
const app = require('./app');
const connectToDB = require('./config/db');
const { PORT } = require('./constants/app');

const start = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI;
    await connectToDB(MONGO_URI);

    const server = http.createServer(app);

    server.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });

    // graceful shutdown
    process.on('SIGINT', () => {
      console.log('SIGINT received, shutting down');
      server.close(() => process.exit(1));
    });

    process.on('SIGTERM', () => {
      console.log('SIGTERM received, shutting down');
      server.close(() => process.exit(1));
    });
  } catch (error) {
    console.error('Failed to start server', error);
    process.exit(1);
  }
};

start();
