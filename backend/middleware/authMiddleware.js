import jwt from "jsonwebtoken";

export function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            error: "Login required."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (error) {
        res.status(401).json({
            error: "Invalid or expired token."
        });
    }
}

export function isAdmin(req, res, next) {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            error: "Admin access required."
        });
    }

    next();
}