import createError from "http-errors";
import jwt from "jsonwebtoken";
import { User } from "../../models/index";
import {
  AuthCredentials,
  AuthVerifyCredentials,
} from "../interfaces/user.interface";

const JWT_SECRET = process.env.JWT_SECRET;

export const generateVerificationCode = async ({
  name,
  phoneNumber,
}: AuthCredentials) => {
  const [user, created] = await User.findOrCreate({
    where: { phoneNumber },
    defaults: { name, phoneNumber },
  });

  const ONE_MINUTE = 60 * 1000;
  if (
    user.lastCodeSentAt &&
    Date.now() - new Date(user.lastCodeSentAt).getTime() < ONE_MINUTE
  ) {
    throw createError(429, "Too many requests. Please wait a minute.");
  }
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

  if (!created && user.name !== name) {
    user.name = name;
  }

  user.verificationCode = code;
  user.codeExpiresAt = expiresAt;
  user.lastCodeSentAt = new Date();
  await user.save();

  return code;
};

export const verifyCode = async ({
  phoneNumber,
  code,
}: AuthVerifyCredentials) => {
  const user = await User.findOne({
    where: {
      phoneNumber,
    },
  });

  if (!user) throw createError(404, "User not found");

  const isCodeValid = user.verificationCode === code;
  const isNotExpired =
    user.codeExpiresAt && new Date(user.codeExpiresAt) > new Date();

  if (!isCodeValid || !isNotExpired) {
    throw createError(401, "Invalid or expired verification code");
  }

  user.verificationCode = null;
  user.codeExpiresAt = null;
  await user.save();

  const token = jwt.sign({ userId: user.id }, JWT_SECRET!, {
    expiresIn: "24h",
  });
  return { token, user };
};
