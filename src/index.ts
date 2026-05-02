import dotenv from "dotenv";
import express, { Express, Request, Response } from "express";
import cors from "cors";

import userRouter from "./routes/user.route.js";
import storeRouter from "./routes/store.route.js";
import reviewRouter from "./routes/review.route.js";
import missionRouter from "./routes/mission.route.js";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World! This is TypeScript Server!");
});

app.use("/api/v1/users", userRouter);
app.use("/api/v1", storeRouter);
app.use("/api/v1", reviewRouter);
app.use("/api/v1", missionRouter);

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});