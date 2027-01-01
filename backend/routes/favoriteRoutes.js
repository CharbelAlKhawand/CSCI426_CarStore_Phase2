import express from "express";

import {
    fetchFavorites,
    createFavorite,
    removeFavorite
} from "../controllers/favoriteController.js";

import {
    authenticate
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authenticate, fetchFavorites);
router.post("/", authenticate, createFavorite);
router.delete("/:carId", authenticate, removeFavorite);

export default router;