import mongoose from "mongoose";

/* ---------------- ORDER MODEL ---------------- */
const orderSchema = new mongoose.Schema({
    items: [
        {
            name: String,
            price: Number,
            qty: Number,
        }
    ],
    totalAmount: { type: Number, required: true },
    username: { type: String, required: true },
    status: { type: String, default: "Pending" },
    createdAt: { type: Date, default: Date.now }
});

// ✅ Prevent OverwriteModelError
export const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);
