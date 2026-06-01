import {
  Body,
  Controller,
  Get,
  Middlewares,
  Patch,
  Post,
  Produces,
  Request,
  Response,
  SuccessResponse,
  Tags,
  Route,
} from "tsoa";
import { Request as ExpressRequest } from "express";
import passport from "passport";

import { SignupUser, UpdateMyInfo } from "../services/user.service.js";
import {
  UserSignUpRequest,
  UserSignUpResponse,
  UserUpdateMyInfoRequest,
  UserUpdateMyInfoResponse,
} from "../dtos/user.dto.js";
import { authorizeUser } from "../common/middlewares/auth.middlewares.js";
import {
  ApiResponse,
  success,
} from "../common/responses/response.js";

@Route("users")
@Tags("User")
export class UserController extends Controller {
  /**
   * 유저 회원가입을 처리한다.
   * @summary 회원가입 API
   * @param body 회원가입에 필요한 정보
   */
  @Post("signup")
  @SuccessResponse("201", "Created")
  @Response<ApiResponse<null>>(400, "잘못된 요청")
  @Response<ApiResponse<null>>(409, "이미 가입된 이메일")
  public async signup(
    @Body() body: UserSignUpRequest
  ): Promise<ApiResponse<UserSignUpResponse>> {
    const result = await SignupUser(body);

    this.setStatus(201);

    return success(result);
  }

  /**
   * 로그인한 유저의 정보를 수정한다.
   * @summary 내 정보 수정 API
   * @param body 수정할 유저 정보
   */
  @Patch("me")
  @Middlewares(passport.authenticate("jwt", { session: false }))
  @SuccessResponse("200", "OK")
  @Response<ApiResponse<null>>(401, "로그인 필요")
  public async updateMe(
    @Request() req: ExpressRequest,
    @Body() body: UserUpdateMyInfoRequest
  ): Promise<ApiResponse<UserUpdateMyInfoResponse>> {
    const loginUser = req.user as { id: number };

    const result = await UpdateMyInfo(loginUser.id, body);

    return success(result);
  }

  /**
   * 게스트 페이지를 반환한다.
   * @summary 게스트 페이지
   */
  @Get("guest")
  @SuccessResponse("200", "OK")
  @Produces("text/html")
  public async handleGuestPage(): Promise<string> {
    this.setHeader("Content-Type", "text/html; charset=utf-8");

    return `
      <h1>게스트 페이지</h1>
      <p>이 페이지는 로그인이 필요 없습니다.</p>
      <ul>
        <li><a href="/api/v1/users/mypage">마이페이지 (로그인 필요)</a></li>
      </ul>
    `;
  }

  /**
   * 로그인 페이지를 반환한다.
   * @summary 로그인 페이지
   */
  @Get("login")
  @SuccessResponse("200", "OK")
  @Produces("text/html")
  public async handleLoginPage(): Promise<string> {
    this.setHeader("Content-Type", "text/html; charset=utf-8");

    return `
      <h1>로그인 페이지</h1>
      <p>로그인이 필요한 페이지에서 튕겨나오면 여기로 옵니다.</p>
    `;
  }

  /**
   * 로그인한 유저의 마이페이지를 반환한다.
   * @summary 마이페이지
   */
  @Get("mypage")
  @Middlewares(authorizeUser())
  @SuccessResponse("200", "OK")
  @Response<string>(401, "로그인 필요")
  @Produces("text/html")
  public async handleMypage(
    @Request() req: ExpressRequest
  ): Promise<string> {
    this.setHeader("Content-Type", "text/html; charset=utf-8");

    return `
      <h1>마이페이지</h1>
      <p>환영합니다, ${req.cookies.username}님!</p>
      <p>이 페이지는 로그인한 사람만 볼 수 있습니다.</p>
    `;
  }

  /**
   * 테스트용 로그인 쿠키를 생성한다.
   * @summary 로그인 쿠키 생성
   */
  @Get("set-login")
  @SuccessResponse("200", "OK")
  @Produces("text/html")
  public async handleSetLogin(
    @Request() req: ExpressRequest
  ): Promise<string> {
    this.setHeader("Content-Type", "text/html; charset=utf-8");

    req.res!.cookie("username", "UMC10th", {
      maxAge: 3600000,
    });

    return `
      로그인 쿠키(username=UMC10th) 생성 완료!
      <a href="/api/v1/users/mypage">마이페이지로 이동</a>
    `;
  }

  /**
   * 로그인 쿠키를 삭제한다.
   * @summary 로그아웃 처리
   */
  @Get("set-logout")
  @SuccessResponse("200", "OK")
  @Produces("text/html")
  public async handleSetLogout(
    @Request() req: ExpressRequest
  ): Promise<string> {
    this.setHeader("Content-Type", "text/html; charset=utf-8");

    req.res!.clearCookie("username");

    return `
      로그아웃 완료 (쿠키 삭제).
      <a href="/api/v1/users/guest">메인으로</a>
    `;
  }
}