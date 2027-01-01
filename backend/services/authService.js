import pool from "../db.js";
import bcrypt from "bcryptjs";

export async function getUserByEmail(email) {
    const result = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    return result.rows[0];
}

export async function addUser(name, email, password) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
        `INSERT INTO users (name, email, password)
         VALUES ($1, $2, $3)
         RETURNING id, name, email, role`,
        [name, email, hashedPassword]
    );

    return result.rows[0];
}