import {
  findRegionById,
  insertStore,
  getAllStoreReviews,
} from "../repositories/store.repository.js";

export const createStoreService = async (regionId: number, body: any) => {
  const { name, address } = body;

  if (!regionId || !name) {
    const error: any = new Error("지역 ID와 가게 이름은 필수입니다.");
    error.statusCode = 400;
    throw error;
  }

  const region = await findRegionById(regionId);

  if (!region) {
    const error: any = new Error("존재하지 않는 지역입니다.");
    error.statusCode = 404;
    throw error;
  }

  const storeId = await insertStore(regionId, name, address);

  return { storeId };
};

export const listStoreReviews = async (
  storeId: number,
  cursor: number
) => {
  const reviews = await getAllStoreReviews(storeId, cursor);

  return responseFromReviews(reviews);
};

const responseFromReviews = (reviews: any[]) => {
  const lastReview = reviews[reviews.length - 1];

  return {
    data: reviews,
    pagination: {
      cursor: lastReview ? lastReview.id : null,
    },
  };
};