import pg from "pg";
import dotenv from "dotenv";
import fs from "node:fs";

dotenv.config();

const pool = new pg.Pool(
    process.env.DATABASE_URL
        ? {
            connectionString: process.env.DATABASE_URL,
            ssl: {
                ca: fs.readFileSync(
                    new URL("./supabase-ca.crt", import.meta.url),
                    "utf8"
                ),
                rejectUnauthorized: true
            }
        }
        : {
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        }
);

export default pool;