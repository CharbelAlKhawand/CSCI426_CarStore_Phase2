import API from "./api";

export const getCars = () => API.get("/cars");

export const createCar = (carData) =>
    API.post("/cars", carData);

export const updateCar = (id, carData) =>
    API.put(`/cars/${id}`, carData);

export const deleteCar = (id) =>
    API.delete(`/cars/${id}`);