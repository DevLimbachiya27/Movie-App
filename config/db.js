const mongoose = require('mongoose');

// Function to handle database connection
function connectToDatabase() {
    mongoose.connect('mongodb://127.0.0.1:27017/netflixDB');

    // Get the connection object
    const db = mongoose.connection;

    // Handle connection events
    db.on('error', function (error) {
        console.log('Database connection error: ' + error);
    });

    db.once('open', function () {
        console.log('Successfully connected to MongoDB database');
    });

    db.on('disconnected', function () {
        console.log('Database connection disconnected');
    });
}

// Call the connection function
connectToDatabase();

// Export the mongoose instance and connection helper
module.exports = {
    mongoose: mongoose,
    isConnected: function () {
        return mongoose.connection.readyState === 1;
    }
};