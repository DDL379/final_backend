import { verifyToken } from "../utils/jwt.util.js";
import createHttpError from "http-errors";

export const authMiddlerware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer")) {
    throw new createHttpError.Unauthorized(
      "Authorization header missing or malformd"
    );
  }
  const token = authHeader.split(" ")[1];
  const decoded = verifyToken(token);
  req.user = decoded;

  next();
};
