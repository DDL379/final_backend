import { Router } from "express";
import { authController } from "../controllers/auth/auth.controller.js";

const userRouter = Router();

userRouter.post("/me", authController.getUser);
userRouter.get("/me", authController.getUser);

export default userRouter;
