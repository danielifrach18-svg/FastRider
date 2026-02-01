import { Request, Response, NextFunction } from "express";
import { getAllAreas, getAllVenues } from "../services/parkService";
import { Order, SortBy, VenueType } from "../interfaces/park.Interface";

export const getVenues = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { type, sortBy, order } = req.query;

    const allowedTypes = ["attraction", "food_stand", "restaurant"];
    if (type && !allowedTypes.includes(type as VenueType)) {
      return res.status(400).json({
        message: `Invalid type. Allowed values: ${allowedTypes.join(", ")}`,
      });
    }
    const allowedOrders = ["ASC", "DESC"];
    if (order && !allowedOrders.includes((order as Order).toUpperCase())) {
      return res
        .status(400)
        .json({ message: "Order must be either ASC or DESC" });
    }

    const allowedSortFields = ["name", "waitTime", "rating"];
    if (sortBy && !allowedSortFields.includes(sortBy as SortBy)) {
      return res.status(400).json({
        message: `Cannot sort by ${sortBy}. Allowed fields: ${allowedSortFields.join(", ")}`,
      });
    }
    const venues = await getAllVenues(req.query);
    res.json(venues);
  } catch (error) {
    next(error);
  }
};

export const getAreas = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const areas = await getAllAreas();
    res.json(areas);
  } catch (error) {
    next(error);
  }
};
