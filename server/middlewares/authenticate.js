import jwt from "jsonwebtoken";
import { TError } from "../ErrorClass/TError.js";

export const authenticate = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return next(new TError(401, "User not logged in"));
    }

    try {
        if (!process.env.JWT_SECRET) {
            throw new TError(500, "JWT_SECRET is not configured");
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded);

        req.user = decoded;

        next();
    } catch (err) {
        next(new TError(401, "Invalid or expired token"));
    }
};