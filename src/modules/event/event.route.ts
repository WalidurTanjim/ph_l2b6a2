import express from "express";
import { eventController } from "./event.controller.js";
import auth from "../../middleware/auth.middleware.js";

const router = express?.Router();

// routes
router.post("/", auth("organizer"), eventController?.createEvent);
router.get("/", eventController?.getEvents);
router.get("/:id", eventController?.getEventById);
// router.delete("/:id", auth("organizer"), eventController?.deleteEvent);

export const eventRoute = router;
