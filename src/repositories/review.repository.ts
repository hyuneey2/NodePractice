import { prisma } from "../db.config.js";

export const findStoreById = async (storeId: number) => {
  return await prisma.store.findUnique({
    where: {
      id: storeId,
    },
  });
};

export const insertReview = async (
  userId: number,
  storeId: number,
  score: number,
  body: string
) => {
  const review = await prisma.review.create({
    data: {
      userId,
      storeId,
      score,
      body,
    },
  });

  return review.id;
};

export const findReviewsByUserId = async (
  userId: number,
  cursor: number
) => {
  return await prisma.review.findMany({
    where: {
      userId,
      id: {
        gt: cursor,
      },
    },
    select: {
      id: true,
      score: true,
      body: true,
      createdAt: true,
      store: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      id: "asc",
    },
    take: 5,
  });
};