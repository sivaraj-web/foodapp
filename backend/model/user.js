import mongoose from "mongoose";

/* ---------------- USER MODEL ---------------- */
const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
});

// ✅ Prevent OverwriteModelError
export const User = mongoose.models.User || mongoose.model("User", userSchema);
