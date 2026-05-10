import { prisma } from "../db.config.js";

export const createUser = async (user: any) => {
  const createdUser = await prisma.user.create({
    data: {
      email: user.email,
      password: user.password,
      name: user.name,
      gender: user.gender,
      birth: new Date(user.birth),
      address: user.address,
      detailAddress: user.detailAddress,
      phoneNumber: user.phoneNumber,
    },
  });

  return createdUser.id;
};

export const createUserFavorCategories = async (
  userId: number,
  preferences: number[]
) => {
  if (!preferences || preferences.length === 0) {
    return;
  }

  await prisma.userFavorCategory.createMany({
    data: preferences.map((categoryId) => ({
      userId,
      foodCategoryId: categoryId,
    })),
  });
};