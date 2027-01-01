import {
    getFavorites,
    addFavorite,
    deleteFavorite
} from "../services/favoriteService.js";

export async function fetchFavorites(req, res, next) {
    try {
        const favorites = await getFavorites(req.user.id);
        res.status(200).json(favorites);
    } catch (error) {
        next(error);
    }
}

export async function createFavorite(req, res, next) {
    try {
        const { carId } = req.body;

        if (!Number.isInteger(Number(carId)) || Number(carId) <= 0) {
            return res.status(400).json({
                error: "Valid car ID is required."
            });
        }

        const favorite = await addFavorite(req.user.id, carId);

        if (!favorite) {
            return res.status(400).json({
                error: "Car already in favorites."
            });
        }

        res.status(201).json(favorite);
    } catch (error) {
        if (error.code === "23503") {
            return res.status(404).json({
                error: "Car not found."
            });
        }

        next(error);
    }
}

export async function removeFavorite(req, res, next) {
    try {
        const deleted = await deleteFavorite(
            req.user.id,
            req.params.carId
        );

        if (!deleted) {
            return res.status(404).json({
                error: "Favorite not found."
            });
        }

        res.status(200).json({
            message: "Favorite removed."
        });
    } catch (error) {
        next(error);
    }
}