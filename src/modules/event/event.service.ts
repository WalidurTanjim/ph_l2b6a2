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

// getEventById
const getEventById = async(id: string) => {
     const existing_event = await pool.query(`SELECT * FROM events WHERE id=$1`, [id]);

     if(existing_event?.rowCount === 0) {
          throw new AppError("Event not found!", 404)
     }
     const event = existing_event?.rows[0];

     // event_organizer_id
     const event_organizer_id = existing_event?.rows[0]?.organizer_id;

     // get organizer
     const organizer = await pool.query(`SELECT * FROM users WHERE id=$1`, [event_organizer_id]);
     const organizer_user = organizer?.rows[0];
     if(organizer_user) {
          delete organizer_user?.password;
          delete organizer_user?.role;
          delete organizer_user?.created_at;
          delete organizer_user?.updated_at;
     }
     
     const { created_at, updated_at, ...rest } = event;
     const result = {
          ...rest,
          organizer: {
               ...organizer_user
          },
          created_at,
          updated_at
     }
     return result;
}

// deleteEvent
const deleteEvent = async(id: string) => {
     const result = await pool.query(`DELETE FROM events WHERE id=$1`, [id]);

     if(result?.rowCount === 0) {
          throw new AppError("Event not found!", 404);
     }
}

export const eventService = {
     createEvent,
     getEvents,
     getEventById,
     deleteEvent
}
