import { Body, Controller, Get, Middlewares, Post, Request, SuccessResponse, Tags, Route } from "tsoa";
import { SignupUser } from "../services/user.service.js";
import { UserSignUpRequest, UserSignUpResponse } from "../dtos/user.dto.js";
import { authorizeUser } from "../common/middlewares/auth.middlewares.js";
import { Request as ExpressRequest } from "express";
import { ApiResponse, success } from "../common/responses/response.js";

@Route("users")
@Tags("User")
export class UserController extends Controller {
  /**
   * 유저 회원가입을 처리한다
   * @param body 회원가입에 필요한 정보
   */
  @SuccessResponse("201", "Created")
  @Post("signup")
  public async signup(
    @Body() body: UserSignUpRequest
  ): Promise<ApiResponse<UserSignUpResponse>> { 
    
    const result = await SignupUser(body);

    this.setStatus(201); 

    return success(result);
  }

  @Get("guest")
  public async handleGuestPage(): Promise<String> {
    return `
            <h1>게스트 페이지</h1>
            <p>이 페이지는 로그인이 필요 없습니다.</p>
            <ul>
                <li><a href="/api/v1/users/mypage">마이페이지 (로그인 필요)</a></li>
            </ul>
        `;
  }

  @Get("login")
  public async handleLoginPage(): Promise<String> {
    return "<h1>로그인 페이지</h1><p>로그인이 필요한 페이지에서 튕겨나오면 여기로 옵니다.</p>";
  }

  @Get("mypage")
  @Middlewares(authorizeUser())
  public async handleMypage(@Request() req: ExpressRequest): Promise<String> {
    return `
            <h1>마이페이지</h1>
            <p>환영합니다, ${req.cookies.username}님!</p>
            <p>이 페이지는 로그인한 사람만 볼 수 있습니다.</p>
        `;
  }

  @Get("set-login")
  public async handleSetLogin(@Request() req: ExpressRequest): Promise<String> {
    req.res!.cookie("username", "UMC10th", { maxAge: 3600000 });
    return '로그인 쿠키(username=UMC10th) 생성 완료! <a href="/api/v1/users/mypage">마이페이지로 이동</a>';
  }

  @Get("set-logout")
  public async handleSetLogout(
    @Request() req: ExpressRequest,
  ): Promise<String> {
    req.res!.clearCookie("username");
    return '로그아웃 완료 (쿠키 삭제). <a href="/api/v1/users/guest">메인으로</a>';
  }
}