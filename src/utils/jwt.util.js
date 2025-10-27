import jwt from "jsonwebtoken";
import { env } from "../configs/env.config.js";

export function signToken(payload, option = {}) {
  return jwt.sign(payload, env.JWT_SECERT, {
    algorithm: "HS256",
    expiresIn: env.JWT_EXPIRES_IN,
    ...option,
  });
}

export function verifyToken(token) {
  return jwt.verify(token, env.JWT_SECERT);
}
