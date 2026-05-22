import {
  Body,
  Controller,
  Path,
  Post,
  Response,
  Route,
  SuccessResponse,
  Tags,
} from "tsoa";

import { createReviewService } from "../services/review.service.js";
import { ErrorResponse } from "../dtos/common.dto.js";

interface ReviewMessageResponse {
  message: string;
  result: any;
}

@Route("stores")
@Tags("Review")
export class ReviewController extends Controller {
  /**
   * 특정 가게에 리뷰를 추가한다.
   * @summary 리뷰 추가 API
   */
  @Post("{storeId}/reviews")
  @SuccessResponse("201", "Created")
  @Response<ErrorResponse>(400, "잘못된 요청")
  @Response<ErrorResponse>(404, "가게를 찾을 수 없음")
  @Response<ErrorResponse>(500, "서버 오류")
  public async createReview(
    @Path() storeId: number,
    @Body() body: any
  ): Promise<ReviewMessageResponse> {
    const userId = 1;

    const result = await createReviewService(userId, storeId, body);

    this.setStatus(201);

    return {
      message: "리뷰 추가 성공",
      result,
    };
  }
}