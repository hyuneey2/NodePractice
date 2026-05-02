import { Request, Response } from "express";
import { createReviewService } from "../services/review.service.js";

export const createReview = async (req: Request, res: Response) => {
  try {
    const storeId = Number(req.params.storeId);
    const userId = 1;

    const result = await createReviewService(userId, storeId, req.body);

    return res.status(201).json({
      message: "리뷰 추가 성공",
      result,
    });
  } catch (error: any) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "서버 오류가 발생했습니다.",
    });
  }
};