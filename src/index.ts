import dotenv from "dotenv";
import express, {
  Express,
  Request,
  Response,
  NextFunction,
} from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import swaggerUi from "swagger-ui-express";
import path from "path";
import fs from "fs";
import { ValidateError } from "tsoa";

import { RegisterRoutes } from "./generated/tsoa/routes.js";
dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

/**
 * Swagger JSON 파일 읽기
 *
 * npm start 실행 시:
 * tsoa spec-and-routes && tsx src/index.ts
 *
 * 순서로 실행되므로 dist/swagger.json이 먼저 생성됩니다.
 */
const swaggerPath = path.resolve("dist/swagger.json");
const swaggerFile = JSON.parse(fs.readFileSync(swaggerPath, "utf8"));

/**
 * 기본 미들웨어
 */
app.use(cors());
app.use(express.static("public"));
app.use(morgan("dev"));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

/**
 * 공통 에러 응답 helper
 */
app.use((req: Request, res: Response, next: NextFunction) => {
  (res as any).error = function ({
    errorCode = null,
    message = null,
    data = null,
  }) {
    return this.json({
      resultType: "FAILED",
      error: {
        errorCode,
        reason: message,
        data,
      },
      success: null,
    });
  };

  next();
});

/**
 * Swagger 문서
 *
 * 접속 주소:
 * http://localhost:3000/docs
 */
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerFile));

/**
 * tsoa가 생성한 라우트 등록
 *
 * tsoa 컨트롤러의 @Route("users") + @Post("signup")은
 * 여기서 최종적으로 /api/v1/users/signup으로 등록됩니다.
 */
const router = express.Router();

RegisterRoutes(router);

app.use("/api/v1", router);

/**
 * 404 처리
 */
app.use((req: Request, res: Response) => {
  res.status(404);

  return (res as any).error({
    errorCode: "not_found",
    message: "요청한 API를 찾을 수 없습니다.",
    data: {
      method: req.method,
      path: req.originalUrl,
    },
  });
});

/**
 * 전역 에러 핸들러
 */
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  if (res.headersSent) {
    return next(err);
  }

  /**
   * tsoa validation 에러 처리
   *
   * 예:
   * body에 필수값이 빠졌거나,
   * path/query/body 타입이 맞지 않는 경우
   */
  if (err instanceof ValidateError) {
    res.status(422);

    return (res as any).error({
      errorCode: "validation_failed",
      message: "요청 값이 올바르지 않습니다.",
      data: err.fields,
    });
  }

  const statusCode = err.statusCode || err.status || 500;
  const errorCode = err.errorCode || "unknown";
  const message = err.message || "서버 내부 오류가 발생했습니다.";
  const data = err.data || null;

  res.status(statusCode);

  return (res as any).error({
    errorCode,
    message,
    data,
  });
});

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
  console.log(`[server]: Swagger docs are available at http://localhost:${port}/docs`);
});