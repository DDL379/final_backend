import { Router } from "express";
import { authController } from "../controllers/auth/auth.controller.js";

const authRouter = Router();

authRouter.post("/login/user", authController.loginUser);
authRouter.post("/login/doctor", authController.loginDoctor);

authRouter.post("/register/user", authController.registerUser);
authRouter.post("/register/doctor", authController.registerDoctor);

export default authRouter;
