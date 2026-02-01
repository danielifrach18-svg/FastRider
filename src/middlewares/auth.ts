import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User, UserModel } from "../user/models/user.model";

interface JwtPayload {
  userId: string;
  iat: number;
  exp: number;
}
export interface AuthenticatedRequest extends Request {
  user: UserModel;
}

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ message: "Missing or invalid authorization header" });
  }

  const token = header.split(" ")[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;

    const user = await User.findByPk(payload.userId);

    if (!user) {
      return res.status(401).json({ message: "User no longer exists" });
    }

    (req as AuthenticatedRequest).user = user;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}
