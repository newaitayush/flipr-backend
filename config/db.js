// Import mongoose to connect to MongoDB
const mongoose = require('mongoose');

// Function to connect to MongoDB database
const connectDB = async () => {
  try {
    // Get MongoDB URI from environment variable or use default
    const mongoURI = process.env.MONGODB_URI || 'mongodb+srv://flipperuser:AUKizqzLWubokwcj@ayush.luvq1.mongodb.net/portfolio?retryWrites=true&w=majority&appName=Ayush';
    
    // Check if URI exists
    if (!mongoURI) {
      throw new Error('MongoDB URI is not defined in .env file');
    }
    
    console.log('Attempting to connect to MongoDB...');
    
    // Attempt to connect using connection string from .env file
    const conn = await mongoose.connect(mongoURI);
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If connection fails, show error and exit
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error('Make sure MongoDB is running on your machine!');
    process.exit(1); // Exit with failure code
  }
};

module.exports = connectDB;

// Export function so we can use it in server.js
module.exports = connectDB;