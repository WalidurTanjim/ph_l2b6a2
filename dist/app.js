import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { authRoute } from "./modules/auth/auth.route.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { eventRoute } from "./modules/event/event.route.js";
const app = express();
// middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// root route
app.get("/", (req, res) => {
    res.send("Hello Next Level Developers!");
});
// auth route
app.use("/api/v1/auth", authRoute);
// event route
app.use("/api/v1/events", eventRoute);
// 404 not found route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});
// global error middleware
app.use(errorHandler);
export default app;
