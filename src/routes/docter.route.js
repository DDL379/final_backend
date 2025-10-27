import { Router } from "express";
import { authController } from "../controllers/auth/auth.controller.js";

const doctorRouter = Router();

doctorRouter.post("/me", authController.getDoctor);
doctorRouter.get("/me", authController.getDoctor);

export default doctorRouter;
