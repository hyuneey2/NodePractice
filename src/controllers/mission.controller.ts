import {
  Body,
  Controller,
  Get,
  Patch,
  Path,
  Post,
  Query,
  Response,
  Route,
  SuccessResponse,
  Tags,
} from "tsoa";

import {
  createMissionService,
  challengeMissionService,
  listStoreMissionsService,
  listOngoingMissionsService,
  completeMissionService,
} from "../services/mission.service.js";
import { ErrorResponse } from "../dtos/common.dto.js";

interface MissionMessageResponse {
  message: string;
  result: any;
}

@Route("stores")
@Tags("Mission")
export class StoreMissionController extends Controller {
  /**
   * 특정 가게에 미션을 추가한다.
   * @summary 가게 미션 추가 API
   */
  @Post("{storeId}/missions")
  @SuccessResponse("201", "Created")
  @Response<ErrorResponse>(400, "잘못된 요청")
  @Response<ErrorResponse>(404, "가게를 찾을 수 없음")
  @Response<ErrorResponse>(500, "서버 오류")
  public async createMission(
    @Path() storeId: number,
    @Body() body: any
  ): Promise<MissionMessageResponse> {
    const result = await createMissionService(storeId, body);

    this.setStatus(201);

    return {
      message: "미션 추가 성공",
      result,
    };
  }

  /**
   * 특정 가게의 미션 목록을 조회한다.
   * @summary 가게 미션 목록 조회 API
   */
  @Get("{storeId}/missions")
  @SuccessResponse("200", "OK")
  @Response<ErrorResponse>(400, "잘못된 요청")
  @Response<ErrorResponse>(404, "가게를 찾을 수 없음")
  @Response<ErrorResponse>(500, "서버 오류")
  public async listStoreMissions(
    @Path() storeId: number,
    @Query() cursor?: number
  ): Promise<any> {
    return await listStoreMissionsService(storeId, cursor ?? 0);
  }
}

@Route("missions")
@Tags("Mission")
export class MissionController extends Controller {
  /**
   * 특정 미션에 도전한다.
   * @summary 미션 도전 API
   */
  @Post("{missionId}/challenge")
  @SuccessResponse("201", "Created")
  @Response<ErrorResponse>(400, "잘못된 요청")
  @Response<ErrorResponse>(404, "미션을 찾을 수 없음")
  @Response<ErrorResponse>(409, "이미 도전 중인 미션")
  @Response<ErrorResponse>(500, "서버 오류")
  public async challengeMission(
    @Path() missionId: number
  ): Promise<MissionMessageResponse> {
    const userId = 1;

    const result = await challengeMissionService(userId, missionId);

    this.setStatus(201);

    return {
      message: "미션 도전 성공",
      result,
    };
  }
}

@Route("users")
@Tags("Mission")
export class UserMissionController extends Controller {
  /**
   * 특정 유저가 진행 중인 미션 목록을 조회한다.
   * @summary 진행 중인 미션 목록 조회 API
   */
  @Get("{userId}/missions/ongoing")
  @SuccessResponse("200", "OK")
  @Response<ErrorResponse>(400, "잘못된 요청")
  @Response<ErrorResponse>(404, "유저를 찾을 수 없음")
  @Response<ErrorResponse>(500, "서버 오류")
  public async listOngoingMissions(
    @Path() userId: number,
    @Query() cursor?: number
  ): Promise<any> {
    return await listOngoingMissionsService(userId, cursor ?? 0);
  }

  /**
   * 특정 유저의 특정 미션을 완료 처리한다.
   * @summary 미션 완료 처리 API
   */
  @Patch("{userId}/missions/{missionId}/complete")
  @SuccessResponse("200", "OK")
  @Response<ErrorResponse>(400, "잘못된 요청")
  @Response<ErrorResponse>(404, "유저 또는 미션을 찾을 수 없음")
  @Response<ErrorResponse>(500, "서버 오류")
  public async completeMission(
    @Path() userId: number,
    @Path() missionId: number
  ): Promise<MissionMessageResponse> {
    const result = await completeMissionService(userId, missionId);

    return {
      message: "미션 완료 처리 성공",
      result,
    };
  }
}