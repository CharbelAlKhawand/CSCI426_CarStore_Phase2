import pool from "../db.js";

export async function getFavorites(userId) {
    const result = await pool.query(
        `SELECT cars.*
         FROM favorites
         JOIN cars ON favorites.car_id = cars.id
         WHERE favorites.user_id = $1`,
        [userId]
    );

    return result.rows;
}

export async function addFavorite(userId, carId) {
    const result = await pool.query(
        `INSERT INTO favorites (user_id, car_id)
         VALUES ($1, $2)
         ON CONFLICT (user_id, car_id) DO NOTHING
         RETURNING *`,
        [userId, carId]
    );

    return result.rows[0];
}

export async function deleteFavorite(userId, carId) {
    const result = await pool.query(
        `DELETE FROM favorites
         WHERE user_id = $1 AND car_id = $2`,
        [userId, carId]
    );

    return result.rowCount > 0;
}