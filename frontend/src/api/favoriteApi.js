import API from "./api";

export const getFavorites = () =>
    API.get("/favorites");

export const addFavorite = (carId) =>
    API.post("/favorites", { carId });

export const deleteFavorite = (carId) =>
    API.delete(`/favorites/${carId}`);