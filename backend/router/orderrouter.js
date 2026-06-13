import express from "express";
import { Order } from "../model/order.js";

const router = express.Router();

// GET all orders (Admin)
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST new order (User must provide username)
router.post("/", async (req, res) => {
    const { items, totalAmount, username } = req.body;

    if (!username) return res.status(401).json({ message: "Login required to place order" });
    if (!items || !items.length) return res.status(400).json({ message: "No items in order" });

    try {
        const order = new Order({ items, totalAmount, username });
        await order.save();
        res.status(201).json({ message: "Order placed successfully", order });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT update order status (Admin)
router.put("/:id", async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: "Order not found" });

        order.status = req.body.status || order.status;
        await order.save();

        res.json(order);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
