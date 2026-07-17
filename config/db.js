const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://aishwarya:1234@cluster0.6ovbpvs.mongodb.net/');
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("Mongoose connection failed",error);
    process.exit(1);
  }
};

module.exports = connectDB;