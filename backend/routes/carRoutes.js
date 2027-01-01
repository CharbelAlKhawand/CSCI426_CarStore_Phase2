import express from "express";

import {
    fetchCars,
    createCar,
    editCar,
    removeCar
} from "../controllers/carController.js";

import {
    authenticate,
    isAdmin
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", fetchCars);
router.post("/", authenticate, isAdmin, createCar);
router.put("/:id", authenticate, isAdmin, editCar);
router.delete("/:id", authenticate, isAdmin, removeCar);

export default router;