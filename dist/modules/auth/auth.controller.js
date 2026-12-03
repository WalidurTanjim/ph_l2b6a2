import { authService } from "./auth.service.js";
// signup
const signup = async (req, res, next) => {
    try {
        const result = await authService?.signup(req?.body);
        // console.log("Signup result ctrl:", result);
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
};
// signin
const signin = async (req, res, next) => {
    try {
        const result = await authService?.signin(req?.body);
        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
};
export const authController = {
    signup,
    signin,
};
