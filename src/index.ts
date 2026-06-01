import dotenv from "dotenv";
import express from "express";
import type { Express, Request, Response, NextFunction } from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import swaggerUi from "swagger-ui-express";
import path from "path";
import fs from "fs";
import passport from "passport";
import { ValidateError } from "tsoa";

import { RegisterRoutes } from "./generated/tsoa/routes.js";
import { googleStrategy, jwtStrategy } from "./auth.config.js";

dotenv.config();

/**
 * Passport Strategy 등록
 */
passport.use("google", googleStrategy);
passport.use("jwt", jwtStrategy);

const app: Express = express();
const port = process.env.PORT || 3000;

/**
 * Swagger JSON 파일 읽기
 *
 * dist/swagger.json이 없으면 서버가 아예 죽을 수 있어서
 * 방어 코드로 처리했습니다.
 */
const swaggerPath = path.resolve("dist/swagger.json");
const swaggerFile = fs.existsSync(swaggerPath)
  ? JSON.parse(fs.readFileSync(swaggerPath, "utf8"))
  : null;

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
 * Passport 초기화
 */
app.use(passport.initialize());

/**
 * 공통 성공/실패 응답 helper
 */
app.use((req: Request, res: Response, next: NextFunction) => {
  (res as any).success = function ({ message = null, data = null }) {
    return this.json({
      resultType: "SUCCESS",
      error: null,
      success: {
        message,
        data,
      },
    });
  };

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
if (swaggerFile) {
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerFile));
} else {
  console.warn("[swagger]: dist/swagger.json 파일이 없어 /docs 라우트를 건너뜁니다.");
}

/**
 * Google 로그인 시작 라우트
 *
 * 브라우저에서 접속:
 * http://localhost:3000/oauth2/login/google
 */
app.get(
  "/oauth2/login/google",
  passport.authenticate("google", {
    scope: ["email", "profile"],
    session: false,
  })
);

/**
 * Google 로그인 성공 후 돌아오는 Callback 라우트
 *
 * Google Cloud Console에 등록해야 하는 Redirect URI:
 * http://localhost:3000/oauth2/callback/google
 */
app.get(
  "/oauth2/callback/google",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "/login-failed",
  }),
  (req: Request, res: Response) => {
    return res.status(200).json({
      success: true,
      tokens: req.user,
    });
  }
);

/**
 * Google 로그인 실패 테스트용 라우트
 */
app.get("/login-failed", (req: Request, res: Response) => {
  res.status(401);

  return (res as any).error({
    errorCode: "login_failed",
    message: "Google 로그인에 실패했습니다.",
    data: null,
  });
});

/**
 * JWT 인증 미들웨어
 *
 * Authorization: Bearer <accessToken>
 */
const isLogin = passport.authenticate("jwt", {
  session: false,
});

/**
 * JWT 인증 테스트 라우트
 *
 * Header:
 * Authorization: Bearer accessToken값
 */
app.get("/mypage", isLogin, (req: Request, res: Response) => {
  const user = req.user as {
    id: number;
    email: string;
    name?: string;
  };

  return (res as any).success({
    message: `인증 성공! ${user.name ?? user.email}님의 마이페이지입니다.`,
    data: {
      user,
    },
  });
});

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
   */
  if (err instanceof ValidateError) {
    res.status(422);

    return (res as any).error({
      errorCode: "validation_failed",
      message: "요청 값이 올바르지 않습니다.",
      data: err.fields,
    });
  }

  /**
   * Passport JWT 인증 실패 처리
   */
  if (err?.name === "UnauthorizedError") {
    res.status(401);

    return (res as any).error({
      errorCode: "unauthorized",
      message: "인증이 필요합니다.",
      data: null,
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

  if (swaggerFile) {
    console.log(`[server]: Swagger docs are available at http://localhost:${port}/docs`);
  }

  console.log(`[auth]: Google login URL: http://localhost:${port}/oauth2/login/google`);
});