import { Router } from "express";
import { authController } from "../controllers/auth/auth.controller.js";
import { authMiddlerware } from "../middlewares/auth.middleware.js";

const doctorRouter = Router();

doctorRouter.post("/me", authMiddlerware, authController.getDoctor);
doctorRouter.get("/me", authMiddlerware, authController.getDoctor);

export default doctorRouter;
