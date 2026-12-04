import express from "express";
import { bookingController } from "./booking.controller.js";
import auth from "../../middleware/auth.middleware.js";

// router
const router = express?.Router();

router.post("/", auth("attendee", "organizer"), bookingController?.createBooking);

export const bookingRoute = router;
