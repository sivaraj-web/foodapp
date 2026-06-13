import mongoose from "mongoose";

/* ---------------- FOOD MODEL ---------------- */
const foodSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    available: { type: Boolean, default: true },
    category: { type: String, required: true }
});

// ✅ Prevent OverwriteModelError
export const Food = mongoose.models.Food || mongoose.model("Food", foodSchema);
