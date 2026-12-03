import bcrypt from "bcryptjs";
import { pool } from "../../config/db.js";
import { SignUpUser } from "./auth.interface.js";
import { AppError } from "../../errors/AppError.js";

// signup
const signup = async(payload: SignUpUser) => {
     const { name, email, password, role } = payload;

     if(!name || !email || !password || !role) {
          throw new AppError("Validation failure", 400)
     }

     const hashedPassword = await bcrypt.hash(password, 10);

     try{
          const result = await pool.query(`INSERT INTO users(name, email, password, role) VALUES($1, $2, $3, $4) RETURNING *`, [name, email, hashedPassword, role]);

          delete result?.rows[0]?.password;

          return result?.rows[0];
     }catch(err: any) {
          console.error("Signup error auth srv:", err);

          if(err?.code === "23505") {
               throw new AppError("Email already registered", 409)
          }

          throw err;
     }
}

export const authService = {
     signup,
}
