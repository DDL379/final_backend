import { Router } from "express";
import { authController } from "../controllers/auth/auth.controller.js";
import { authMiddlerware } from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.post("/me", authMiddlerware, authController.getUser);
userRouter.get("/me", authMiddlerware, authController.getUser);

export default userRouter;
