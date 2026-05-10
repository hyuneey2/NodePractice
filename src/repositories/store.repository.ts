import { prisma } from "../db.config.js";

export const findRegionById = async (regionId: number) => {
  return await prisma.region.findUnique({
    where: {
      id: regionId,
    },
  });
};

export const insertStore = async (
  regionId: number,
  name: string,
  address?: string
) => {
  const store = await prisma.store.create({
    data: {
      regionId,
      name,
      address,
    },
  });

  return store.id;
};

export const getAllStoreReviews = async (
  storeId: number,
  cursor: number
) => {
  return await prisma.review.findMany({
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
      user: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    where: {
      storeId,
      id: {
        gt: cursor,
      },
    },
    orderBy: {
      id: "asc",
    },
    take: 5,
  });
};