const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    // Fallback logic for local environment without proper DB credentials during dev
    console.warn('Note: Ensure your MONGODB_URI is correct in the .env file.');
    // process.exit(1); 
  }
};

module.exports = connectDB;