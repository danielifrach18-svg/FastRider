import { Request, Response, NextFunction } from "express";
import logger from "../config/logger";
import { ZodError } from "zod";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof ZodError) {
    const messages = err.issues.map((issue) => issue.message);

    logger.warn(
      `${req.method} ${req.originalUrl} - Status: 400 - Validation error`,
      { errors: err.issues },
    );

    return res.status(400).json({
      error: "Validation error",
      details: messages,
    });
  }

  const status = err.status || 500;
  const message = err.message || "Internal Server Error";

  logger.error(
    `${req.method} ${req.originalUrl} - Status: ${status} - ${message}`,
  );

  res.status(status).json({
    error: message,
  });
};
