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

// getBookingByUserId
const getBookingByUserId = async(req: Request, res: Response, next: NextFunction) => {
     try{
          const result = await bookingService?.getBookingByUserId(req?.user?.id);

          return res.status(200).json({
               success: true,
               message: "Bookings retrieved successfullyf",
               data: result
          })
     }catch(err) {
          console.error("Booking by attendee id err ctrl:", err);
          next(err);
     }
}

// cancelBooking
const cancelBooking = async(req: Request, res: Response, next: NextFunction) => {
     console.log("params:", req?.params?.id);
     try{
          const result = await bookingService?.cancelBooking(req?.params?.id as string, req?.user?.id);
          console.log("Cancel booking by id ctrl:", result)

          return res.status(200).json({
               success: true,
               message: "Booking cancelled successfully",
               data: result
          })
     }catch(err) {
          console.error("Booking cancel err ctrl:", err);
          next(err);
     }
}

export const bookingController = {
     createBooking,
     getBookingByUserId,
     cancelBooking
}