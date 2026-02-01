import express from "express";
import { errorHandler } from "./middlewares/errorHandler";
import userRouter from "./user/routes/userRouter";
import parkRouter from "./park/routes/parkRouter";
import fastRiderRouter from "./fastRider/routes/fastRiderRouter";

const app = express();
app.use(express.json());
app.use("/api/user", userRouter);
app.use("/api/park", parkRouter);
app.use("/api/fastrider", fastRiderRouter);
app.use(errorHandler);

export default app;
