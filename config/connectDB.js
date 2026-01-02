const mongoose = require('mongoose');

// Function to connect to MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);       // retourne une promesse
        /// If the connection is successful (promise resolved)
        console.log('MongoDB connected successfully');
    } catch (error) {
        /// If the connection fails (promise rejected)
        console.error('Failed to connect to MongoDB:', error);
        process.exit(1); // Exit process with failure : optional
    }
};

module.exports = connectDB;