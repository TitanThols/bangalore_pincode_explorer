require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dns = require("dns");

// Use Google DNS to fix SRV resolution issues with MongoDB Atlas
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const pincodeRoute = require("./routes/pincode");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/pincode", pincodeRoute);

app.get("/", (req, res) => {
  res.send("Bangalore Pincode Explorer API running.");
});

// Connect to MongoDB then start server
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log("MongoDB connected successfully");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

connectDB();
