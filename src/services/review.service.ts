import { findStoreById, insertReview } from "../repositories/review.repository.js";

export const createReviewService = async (
  userId: number,
  storeId: number,
  body: any
) => {
  const { score, body: reviewBody } = body;

  if (!storeId || !score) {
    const error: any = new Error("가게 ID와 평점은 필수입니다.");
    error.statusCode = 400;
    throw error;
  }

  const store = await findStoreById(storeId);

  if (!store) {
    const error: any = new Error("존재하지 않는 가게입니다.");
    error.statusCode = 404;
    throw error;
  }

  const reviewId = await insertReview(userId, storeId, score, reviewBody);

  return { reviewId };
};