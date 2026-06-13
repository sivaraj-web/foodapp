import { Food } from "../model/food.js";
import { Order } from "../model/order.js";


/* ---------------- FOOD ---------------- */
// GET all foods
export const getFoods = async (req, res) => {
    try {
        const foods = await Food.find();
        res.json(foods);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ADD new food
export const addFood = async (req, res) => {
    try {
        const food = new Food(req.body);
        await food.save();
        res.status(201).json(food);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// UPDATE food
export const updateFood = async (req, res) => {
    try {
        const { name, price, category, available } = req.body;
        const food = await Food.findByIdAndUpdate(
            req.params.id,
            { name, price, category, available },
            { new: true }
        );
        if (!food) return res.status(404).json({ message: "Food not found" });
        res.json(food);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// DELETE food
export const deleteFood = async (req, res) => {
    try {
        const food = await Food.findByIdAndDelete(req.params.id);
        if (!food) return res.status(404).json({ message: "Food not found" });
        res.json({ message: "Food deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// TOGGLE availability (Admin)
export const toggleAvailability = async (req, res) => {
    try {
        const food = await Food.findById(req.params.id);
        if (!food) return res.status(404).json({ message: "Food not found" });
        food.available = !food.available;
        await food.save();
        res.json(food);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

/* ---------------- ORDER ---------------- */
// PLACE order (User)
export const placeOrder = async (req, res) => {
    try {
        const order = new Order(req.body);
        await order.save();
        res.status(201).json(order);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET all orders (Admin)
export const getOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// UPDATE order status (Admin)
export const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!order) return res.status(404).json({ message: "Order not found" });
        res.json(order);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
