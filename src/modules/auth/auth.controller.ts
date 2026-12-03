import { NextFunction, Request, Response } from "express";
import { authService } from "./auth.service.js";

// signup
const signup = async(req: Request, res: Response, next: NextFunction) => {
     try {
          const result = await authService?.signup(req?.body);
          // console.log("Signup result ctrl:", result);

          return res.status(201).json({
               success: true,
               message: "User registered successfully",
               data: result
          })
     } catch(err) {
          next(err);
     }
}

export const authController = {
     signup,
}
