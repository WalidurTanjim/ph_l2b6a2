import { pool } from "../../config/db.js";
import { AppError } from "../../errors/AppError.js";
import { CreateBooking } from "./booking.interface.js";

// createBooking
const createBooking = async(payload: CreateBooking, user_id: string) => {
     const { event_id, tickets_booked } = payload;

     if(!event_id || !tickets_booked) {
          throw new AppError("Validation failure", 400);
     }

     // find event by event_id
     const existing_event = await pool.query(`SELECT * FROM events WHERE id=$1`, [event_id]);

     if(existing_event?.rowCount === 0) {
          throw new AppError("Event not found!", 404);
     }

     const event = existing_event?.rows[0];

     // check is this user organizer or not
     if(user_id === event?.organizer_id) {
          throw new AppError("Forbidden. Organizers cannot book their own events", 403);
     }

     // check date
     const now = new Date();
     if(event?.date < now) {
          throw new AppError("Bad request. Date passed", 400);
     }

     // check seats is available or not
     if(tickets_booked > event?.available_seats) {
          throw new AppError("Sold Out / Insufficient seats", 400);
     }

     const total_price = event?.price * tickets_booked;
     const decrement_available_seats = event?.available_seats - tickets_booked;

     // create booking query
     const result = await pool.query(`INSERT INTO bookings(event_id, attendee_id, tickets_booked, total_price, status) VALUES($1, $2, $3, $4, $5) RETURNING *`, [event_id, user_id, tickets_booked, total_price, "confirmed"]);

     if(result?.rowCount !== 0) {
          await pool.query(`UPDATE events SET available_seats=$1 WHERE id=$2`, [decrement_available_seats, event_id]);
     }

     return result?.rows[0]
}

// getBookingByUserId
const getBookingByUserId = async(user_id: string) => {
     if(!user_id) {
          throw new AppError("Validation failure", 400);
     }

     // get bookings by attendee id (user_id)
     const existing_bookings = await pool.query(`SELECT * FROM bookings WHERE attendee_id=$1`, [user_id]);
     if(existing_bookings?.rowCount === 0) {
          throw new AppError("Booking not found!", 404);
     }

     const bookings = existing_bookings?.rows;
     const result = await Promise.all(bookings?.map(async booking => {
          const existing_event = await pool?.query(`SELECT * FROM events WHERE id=$1`, [booking?.event_id]);

          if(existing_event?.rowCount === 0) {
               throw new AppError("Event not found!", 404)
          }

          const event = existing_event?.rows[0];

          return {
               id: booking?.id,
               event: {
                    id: event?.id,
                    title: event?.title,
                    date: event?.date,
                    location: event?.location
               },
               tickets_booked: booking?.tickets_booked,
               total_price: booking?.total_price,
               status: booking?.status,
               created_at: booking?.created_at,
          }
     }));

     return result;
}

// cancelBooking
const cancelBooking = async(id: string, user_id: string) => {
     if(!id) {
          throw new AppError("Validation failure", 400)
     }

     // find booking by id
     const existing_booking = await pool.query(`SELECT * FROM bookings WHERE id=$1`, [id]);

     if(existing_booking?.rowCount === 0) {
          throw new AppError("Booking not found!", 404)
     }

     const booking = existing_booking?.rows[0];

     if(booking?.attendee_id !== user_id) {
          throw new AppError('Forbidden. User not same', 403)
     }

     if(booking?.status === "cancelled") {
          throw new AppError("Conflict", 409) 
     }

     // find event by event_id
     const existing_event = await pool.query(`SELECT * FROM events WHERE id=$1`, [booking?.event_id]);

     if(existing_event?.rowCount === 0) {
          throw new AppError("Event not found!", 404)
     }

     const event = existing_event?.rows[0];

     // check date
     const now = new Date();
     if(event?.date <= now) {
          throw new AppError("a booking cannot be cancelled after the event has started", 400)
     }

     const booking_result = await pool.query(`UPDATE bookings SET status=$1 WHERE id=$2 RETURNING *`, ['cancelled', id]);

     if(booking_result?.rowCount !== 0) {
          const updated_total_seats = event?.available_seats + booking?.tickets_booked;
          await pool.query(`UPDATE events SET available_seats=$1 WHERE id=$2 RETURNING *`, [updated_total_seats, booking?.event_id]);
     }

     return booking_result?.rows[0];
}

export const bookingService = { 
     createBooking,
     getBookingByUserId,
     cancelBooking
}