import { success } from "zod";

export default function errorMiddleware(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  const detail = err.detail || null;

  console.log(err);
  res.status(statusCode).json({ success: false, message, detail });
}
