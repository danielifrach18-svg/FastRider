import { Request, Response, NextFunction } from "express";
import logger from "../../config/logger";
import { generateVerificationCode, verifyCode } from "../services/userService";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { phoneNumber, name } = req.body;
    const code = await generateVerificationCode({ name, phoneNumber });
    logger.info(`\n Code for ${phoneNumber} is ${code} \n`);

    return res
      .status(201)
      .json({ message: "Verification code sent (check server logs)" });
  } catch (error) {
    next(error);
  }
};

export const verify = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { phoneNumber, code } = req.body;
    const result = await verifyCode({ phoneNumber, code });
    logger.info(`User verified: ${phoneNumber}`);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
