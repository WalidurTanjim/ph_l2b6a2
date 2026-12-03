import { AppError } from "../errors/AppError.js";
export function errorHandler(err, req, res, next) {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
    }
    if (err?.code === "22P02") {
        return res.status(400).json({
            success: false,
            message: "Wrong input format",
        });
    }
    console.error("Unhandled Error:", err);
    return res.status(500).json({
        success: false,
        message: err?.message || "Internal Server Error",
    });
}
