// foodRouter.js
import express from "express";
import {
    getFoods,
    addFood,
    updateFood,
    deleteFood,
    toggleAvailability
} from "../controller/foodController.js";

const router = express.Router();

router.get("/", getFoods);
router.post("/", addFood);
router.put("/:id", updateFood);
router.delete("/:id", deleteFood);
router.put("/toggle/:id", toggleAvailability);

export default router;
