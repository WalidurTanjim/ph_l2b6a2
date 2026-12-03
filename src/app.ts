import express, { Application, Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import { authRoute } from "./modules/auth/auth.route.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app: Application = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// root route
app.get("/", (req: Request, res: Response) => {
     res.send("Hello Next Level Developers!");
})

// auth router
app.use("/api/v1/auth", authRoute);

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
