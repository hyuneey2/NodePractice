import bcrypt from "bcryptjs";
import { createUser, createUserFavorCategories } from "../repositories/user.repository.js";

export const signupUser = async (body: any) => {
  const {
    email,
    password,
    name,
    gender,
    birth,
    address,
    detailAddress,
    phoneNumber,
    preferences,
  } = body;

  if (!email || !password || !name || !gender || !birth) {
    const error: any = new Error("필수 입력값이 누락되었습니다.");
    error.statusCode = 400;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const userId = await createUser({
    email,
    password: hashedPassword,
    name,
    gender,
    birth,
    address,
    detailAddress,
    phoneNumber,
  });

  if (Array.isArray(preferences) && preferences.length > 0) {
    await createUserFavorCategories(userId, preferences);
  }

  return { userId };
};