import { NextFunction, Request, Response } from "express";
import { eventService } from "./event.service.js";

// createEvent
const createEvent = async(req: Request, res: Response, next: NextFunction) => {
     const id = await req?.user?.id;

     try{
          const result = await eventService?.createEvent(req?.body, id);
          console.log("Event result ctrl:", result);

          return res.status(201).json({
               success: true,
               message: "Event created successfully",
               data: result
          })
     }catch(err) {
          console.error("Create event error ctrl:", err);
          next(err);
     }
}

// getEvents
const getEvents = async(req: Request, res: Response, next: NextFunction) => {
     try{
          const result = await eventService?.getEvents();

          return res.status(200).json({
               success: true,
               message: "Events retrieved successfully",
               data: result
          })
     }catch(err) {
          console.error("Get events error ctrl:", err);
          next(err);
     }
}

// getEventById
const getEventById = async(req: Request, res: Response, next: NextFunction) => {
     try{
          const result = await eventService?.getEventById(req?.params?.id as string);

          return res.status(200).json({
               success: true,
               message: "Event retrieved successfully",
               data: result
          })
     }catch(err) {
          console.error("Get event by id error ctrl:", err);
          next(err);
     }
}

// deleteEvent
const deleteEvent = async(req: Request, res: Response, next: NextFunction) => {
     try{
          const result = await eventService?.deleteEvent(req?.params?.id as string);
          // console.log("delete event ctrl:", result)

          return res.status(200).json({
               success: true,
               message: "Event deleted successfully",
               data: null
          })
     }catch(err) {
          console.error("Get event by id error ctrl:", err);
          next(err);
     }
}

export const eventController = {
     createEvent,
     getEvents,
     getEventById,
     deleteEvent
}
