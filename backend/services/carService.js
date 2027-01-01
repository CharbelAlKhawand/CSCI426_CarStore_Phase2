import pool from "../db.js";

export async function getAllCars() {
    const result = await pool.query("SELECT * FROM cars ORDER BY id");
    return result.rows;
}

export async function addCar(carData) {
    const { brand, model, year, hp, price, image, description } = carData;

    const result = await pool.query(
        `INSERT INTO cars (brand, model, year, hp, price, image, description)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING *`,
        [brand, model, year, hp, price, image, description]
    );

    return result.rows[0];
}

export async function updateCarById(id, carData) {
    const { brand, model, year, hp, price, image, description } = carData;

    const result = await pool.query(
        `UPDATE cars
         SET brand = $1, model = $2, year = $3,
             hp = $4, price = $5, image = $6, description = $7
         WHERE id = $8
         RETURNING *`,
        [brand, model, year, hp, price, image, description, id]
    );

    return result.rows[0];
}

export async function deleteCarById(id) {
    const result = await pool.query(
        "DELETE FROM cars WHERE id = $1",
        [id]
    );

    return result.rowCount > 0;
}