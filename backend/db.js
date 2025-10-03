// db.js
import mongoose from "mongoose";

// MongoDB connection URI from environment variable
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/pixora";

// Function to connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    process.exit(1); // Exit the app if DB connection fails
  }
};

export default connectDB;
