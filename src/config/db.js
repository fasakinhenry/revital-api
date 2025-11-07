const mongoose = require('mongoose');
const { IS_PRODUCTION } = require('../constants/app');

const connectToDB = async (mongoUri) => {
  if (!mongoUri) throw new Error('MONGO_URI is required');
  try {
    await mongoose.connect(mongoUri);
    if (!IS_PRODUCTION) console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', err);
    throw error;
  }
};

module.exports = connectToDB;
