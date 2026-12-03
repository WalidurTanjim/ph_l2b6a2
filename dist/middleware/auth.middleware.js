import jwt from "jsonwebtoken";
import { AppError } from "../errors/AppError.js";
import config from "../config/index.js";
const auth = (...roles) => {
    return (req, res, next) => {
        try {
            const token = req?.headers?.authorization;
            if (!token) {
                throw new AppError("Forbidden", 401);
            }
            const decoded = jwt.verify(token, config?.JWT_ACCESS_TOKEN_SECRET);
            req.user = decoded;
            if (roles.length && !roles.includes(decoded?.role)) {
                throw new AppError("Unauthorized access", 403);
            }
            next();
        }
        catch (err) {
            console.error("Auth middleware error:", err);
            next(err);
        }
    };
};
export default auth;
