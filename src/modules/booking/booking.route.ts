import express from "express";
import { bookingController } from "./booking.controller.js";
import auth from "../../middleware/auth.middleware.js";

// router
const router = express?.Router();

router.post("/", auth("attendee", "organizer"), bookingController?.createBooking);
router.get("/:id", auth("attendee", "organizer"), bookingController?.getBookingByUserId);
router.patch("/:id/cancel", auth("attendee", "organizer"), bookingController?.cancelBooking); 

export const bookingRoute = router;
