import { Router } from "express";
import authRouter from "./auth.route.js";
import userRouter from "./users.route.js";
import doctorRouter from "./docter.route.js";

const mainRouter = Router();

mainRouter.use("/auth", authRouter);

// user & docter
mainRouter.use("/user", userRouter);
mainRouter.use("/user", userRouter);
mainRouter.use("/doctors", doctorRouter);
mainRouter.use("/doctors", doctorRouter);

// docterNote

// health-records

export default mainRouter;
