import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../../config/db.js";
import { SignInUser, SignUpUser } from "./auth.interface.js";
import { AppError } from "../../errors/AppError.js";
import config from "../../config/index.js";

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

// signin
const signin = async(payload: SignInUser) => {
     const { email, password } = payload;

     if(!email || !password) {
          throw new AppError("Validation failure", 400)
     }

     const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [email]);
     if(result?.rowCount === 0) {
          throw new AppError("Invalid email or password", 401)
     }

     // match password
     const matchedPassword = await bcrypt.compare(password, result?.rows[0]?.password);
     if(!matchedPassword) {
          throw new AppError("Invalid email or password", 401)
     }

     const user = result?.rows[0];
     if(user){
          delete user?.password;
          delete user?.created_at;
          delete user?.updated_at
     }

     // user_payload
     const user_payload = {
          id: user?.id,
          role: user?.role
     }

     // generate access_token
     const access_token = jwt.sign(user_payload, config?.JWT_ACCESS_TOKEN_SECRET as string, { expiresIn: "1h" });

     // generate refresh_token
     // const refresh_token = jwt.sign(user_payload, config?.JWT_REFRESH_TOKEN_SECRET as string, { expiresIn: "7d" });

     return { token: access_token, user }; 
}

export const authService = {
     signup,
     signin,
}
