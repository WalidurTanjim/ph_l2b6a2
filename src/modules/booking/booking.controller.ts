import { NextFunction, Request, Response } from "express";
import { bookingService } from "./booking.service.js";

// createBooking
const createBooking = async(req: Request, res: Response, next: NextFunction) => {
     try{
          const result = await bookingService?.createBooking(req?.body, req?.user?.id);

          return res.status(201).json({
               success: true,
               message: "Tickets booked successfully",
               data: result
          })
     }catch(err) {
          console.error("Create booking err ctrl:", err);
          next(err);
     }
}

export const bookingController = {
     createBooking
}