import {
  Body,
  Controller,
  Get,
  Path,
  Post,
  Query,
  Response,
  Route,
  SuccessResponse,
  Tags,
} from "tsoa";

import {
  createStoreService,
  listStoreReviews,
} from "../services/store.service.js";
import { ErrorResponse } from "../dtos/common.dto.js";

interface StoreMessageResponse {
  message: string;
  result: any;
}

@Route("regions")
@Tags("Store")
export class RegionStoreController extends Controller {
  /**
   * 특정 지역에 가게를 추가한다.
   * @summary 가게 추가 API
   */
  @Post("{regionId}/stores")
  @SuccessResponse("201", "Created")
  @Response<ErrorResponse>(400, "잘못된 요청")
  @Response<ErrorResponse>(500, "서버 오류")
  public async createStore(
    @Path() regionId: number,
    @Body() body: any
  ): Promise<StoreMessageResponse> {
    const result = await createStoreService(regionId, body);

    this.setStatus(201);

    return {
      message: "가게 추가 성공",
      result,
    };
  }
}

@Route("stores")
@Tags("Store")
export class StoreController extends Controller {
  /**
   * 특정 가게의 리뷰 목록을 조회한다.
   * @summary 가게 리뷰 목록 조회 API
   */
  @Get("{storeId}/reviews")
  @SuccessResponse("200", "OK")
  @Response<ErrorResponse>(400, "잘못된 요청")
  @Response<ErrorResponse>(404, "가게를 찾을 수 없음")
  @Response<ErrorResponse>(500, "서버 오류")
  public async handleListStoreReviews(
    @Path() storeId: number,
    @Query() cursor?: number
  ): Promise<any> {
    return await listStoreReviews(storeId, cursor ?? 0);
  }
}