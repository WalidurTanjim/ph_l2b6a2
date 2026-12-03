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

export const eventController = {
     createEvent,
}
