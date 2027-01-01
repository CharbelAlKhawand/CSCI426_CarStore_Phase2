import {
    getAllCars,
    addCar,
    updateCarById,
    deleteCarById
} from "../services/carService.js";

export async function fetchCars(req, res, next) {
    try {
        const cars = await getAllCars();
        res.status(200).json(cars);
    } catch (error) {
        next(error);
    }
}

export async function createCar(req, res, next) {
    try {
        const { brand, model, year, hp, price } = req.body;
        
        if (!brand?.trim() || !model?.trim() ||
            !Number.isInteger(Number(year)) || Number(year) <= 0 ||
            !Number.isInteger(Number(hp)) || Number(hp) <= 0 ||
            !Number.isFinite(Number(price)) || Number(price) <= 0) {
            return res.status(400).json({
                error: "Enter valid brand, model, year, hp and price."
            });
        }

        const car = await addCar(req.body);
        res.status(201).json(car);
    } catch (error) {
        next(error);
    }
}

export async function editCar(req, res, next) {
    try {
       const { brand, model, year, hp, price } = req.body;

        if (!brand?.trim() || !model?.trim() ||
            !Number.isInteger(Number(year)) || Number(year) <= 0 ||
            !Number.isInteger(Number(hp)) || Number(hp) <= 0 ||
            !Number.isFinite(Number(price)) || Number(price) <= 0) {
            return res.status(400).json({
                error: "Enter valid brand, model, year, hp and price."
            });
        }

        const car = await updateCarById(req.params.id, req.body);

        if (!car) {
            return res.status(404).json({
                error: "Car not found."
            });
        }

        res.status(200).json(car);
    } catch (error) {
        next(error);
    }
}

export async function removeCar(req, res, next) {
    try {
        const deleted = await deleteCarById(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                error: "Car not found."
            });
        }

        res.status(200).json({
            message: "Car deleted successfully."
        });
    } catch (error) {
        next(error);
    }
}