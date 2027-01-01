import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {
    getUserByEmail,
    addUser
} from "../services/authService.js";

export async function signup(req, res, next) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                error: "All fields are required."
            });
        }

        if (!email.includes("@") || password.length < 6) {
            return res.status(400).json({
                error: "Invalid email or password is too short."
            });
        }

        const existingUser = await getUserByEmail(email);

        if (existingUser) {
            return res.status(400).json({
                error: "Email already exists."
            });
        }

        const user = await addUser(name, email, password);

        res.status(201).json(user);
    } catch (error) {
        next(error);
    }
}

export async function login(req, res, next) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: "Email and password are required."
            });
        }

        const user = await getUserByEmail(email);

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                error: "Invalid email or password."
            });
        }

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "24h" }
        );

        res.status(200).json({
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        next(error);
    }
}