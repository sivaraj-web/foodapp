import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import foodRoutes from "./router/foodrouter.js";  // ✅ separate food router
import userRoutes from "./router/userrouter.js";
import orderRoutes from "./router/orderRouter.js"; // optional if separate




const app = express();
app.use(cors());
app.use(express.json());

// --------------------
// MongoDB connection
// --------------------
const MONGO_URI = "mongodb://127.0.0.1:27017/foodapp";

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("✅ MongoDB connected"))
    .catch(err => console.log("❌ MongoDB connection error:", err));

// --------------------
// Routes
// --------------------
app.use("/api/foods", foodRoutes);      // food endpoints
app.use("/api/auth", userRoutes);       // login/register
app.use("/api/orders", orderRoutes);    // optional if you split orders
app.use("/api/users", userRoutes);

// --------------------
// Server
// --------------------
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
