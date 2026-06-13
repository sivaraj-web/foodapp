import { User } from "../model/user.js";
import bcrypt from "bcryptjs";

// REGISTER
export const register = async (req, res) => {
    const { username, password } = req.body;

    try {
        // Check if user exists
        const exist = await User.findOne({ username });
        if (exist) {
            return res.status(400).json({ message: "User already exists" });
        }

        // Hash password
        const hashed = await bcrypt.hash(password, 10);

        // Create user
        const user = new User({
            username,
            password: hashed,
            role: "user" // default role
        });

        await user.save();

        res.status(201).json({ message: "User registered successfully" });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// LOGIN
export const login = async (req, res) => {
    const { username, password } = req.body;

    try {
        // Find user
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Wrong password" });
        }

        // Success response
        res.json({ message: "Login success", role: user.role });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
