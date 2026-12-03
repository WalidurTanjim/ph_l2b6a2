import express from "express";
import { authController } from "./auth.controller.js";

const router = express?.Router();

// routes
router.post("/signup", authController?.signup);
router.post("/login", authController?.signin);

export const authRoute = router;