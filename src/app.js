import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import errorMiddleware from "./middlewares/error.middleware.js";
import notfoundMiddleware from "./middlewares/notfound.middleware.js";
import mainRouter from "./routes/main.route.js";

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

//routes
app.use("/", mainRouter);

//error middlerware
app.use(errorMiddleware);
app.use(notfoundMiddleware);

export default app;
