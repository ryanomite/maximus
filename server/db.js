const mongoose = require('mongoose');

const connectDB = async () => {
  const conn = await mongoose.connect(`mongodb://${process.env.MONGO_USER}:${process.env.MONGO_PASS}@${process.env.MONGO_HOST}:${process.env.MONGO_PORT}/${process.env.MONGO_DB}?authSource=admin`);
  console.log(`MongoDB connected: ${conn.connection.host}`);
};

module.exports = connectDB;
