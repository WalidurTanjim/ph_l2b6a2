import { pool } from "../../config/db.js";
import { AppError } from "../../errors/AppError.js";
import { CreateEvent } from "./event.interface.js";

// createEvent
const createEvent = async(payload: CreateEvent, user_id: string) => {
     const { title, description, category, date, location, total_seats, price } = payload;

     if(!title || !description || !category || !date || !location || !total_seats || !price) {
          throw new AppError("Validation failure", 400);
     };

     // find user to validate token
     const existing_user = await pool.query(`SELECT * FROM users WHERE id=$1`, [user_id]);
     const user = existing_user?.rows[0];
     if(user_id !== user?.id) {
          throw new AppError("Invalid token", 401);
     }

     const result = await pool.query(`INSERT INTO events(title, description, category, date, location, total_seats, available_seats, price, organizer_id) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`, [title, description, category, date, location, total_seats, total_seats, price, user?.id]); 

     return result?.rows[0]; 
}

// getEvents
const getEvents = async() => {
     const result = await pool.query(`SELECT * FROM events`);

     if(result?.rowCount === 0) {
          throw new AppError("Events unavailable", 404)
     }

     return result?.rows
}

export const eventService = {
     createEvent,
     getEvents,
}
