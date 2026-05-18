import dotenv from "dotenv";
import express, { Express, Request, Response, NextFunction } from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { RegisterRoutes } from "./generated/routes.js";
import { AppError } from "./common/errors/app.error.js";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

app.use((req: Request, res: Response, next: NextFunction) => {
  (res as any).error = function ({ errorCode = null, message = null, data = null }) {
    return this.json({
      resultType: "FAILED",
      error: { errorCode, reason: message, data },
      success: null,
    });
  };
  next();
});

app.use(cors());
app.use(express.static("public"));

app.use(morgan("dev"));
app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const router = express.Router();
RegisterRoutes(router); 
app.use("/api/v1", router);

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;
  const errorCode = err.errorCode || "unknown";
  const message = err.message || "서버 내부 오류가 발생했습니다.";
  const data = err.data || null;

  res.status(statusCode);
  (res as any).error({ errorCode, message, data });
});

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});