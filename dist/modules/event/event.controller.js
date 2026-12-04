import { eventService } from "./event.service.js";
// createEvent
const createEvent = async (req, res, next) => {
    const id = await req?.user?.id;
    try {
        const result = await eventService?.createEvent(req?.body, id);
        console.log("Event result ctrl:", result);
        return res.status(201).json({
            success: true,
            message: "Event created successfully",
            data: result
        });
    }
    catch (err) {
        console.error("Create event error ctrl:", err);
        next(err);
    }
};
// getEvents
const getEvents = async (req, res, next) => {
    try {
        const result = await eventService?.getEvents();
        return res.status(200).json({
            success: true,
            message: "Events retrieved successfully",
            data: result
        });
    }
    catch (err) {
        console.error("Get events error ctrl:", err);
        next(err);
    }
};
// getEventById
const getEventById = async (req, res, next) => {
    try {
        const result = await eventService?.getEventById(req?.params?.id);
        return res.status(200).json({
            success: true,
            message: "Event retrieved successfully",
            data: result
        });
    }
    catch (err) {
        console.error("Get event by id error ctrl:", err);
        next(err);
    }
};
// deleteEvent
const deleteEvent = async (req, res, next) => {
    try {
        const result = await eventService?.deleteEvent(req?.params?.id);
    }
    catch (err) {
        console.error("Get event by id error ctrl:", err);
        next(err);
    }
};
export const eventController = {
    createEvent,
    getEvents,
    getEventById,
    deleteEvent
};
