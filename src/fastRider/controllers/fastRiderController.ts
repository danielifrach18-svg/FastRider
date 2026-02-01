import { Request, Response, NextFunction } from "express";
import { AuthenticatedRequest } from "../../middlewares/auth";
import { bookFastRiderTicket } from "../services/fastRiderService";

export const createBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authReq = req as AuthenticatedRequest;
    const { venueId } = req.body;

    if (!venueId) {
      return res.status(400).json({ message: "venueId is required" });
    }
    const userId = authReq.user.id;

    const ticket = await bookFastRiderTicket(userId, venueId);
    res.status(201).json(ticket);
  } catch (error: any) {
    next(error);
  }
};
