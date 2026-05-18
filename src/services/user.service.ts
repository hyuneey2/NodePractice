import bcrypt from "bcryptjs";
import { createUser, createUserFavorCategories } from "../repositories/user.repository.js";
import { UserSignUpRequest, UserSignUpResponse } from "../dtos/user.dto.js";
import { DuplicateUserEmailError } from "../common/errors/error.js";

export const SignupUser = async (body: UserSignUpRequest): Promise<UserSignUpResponse> => {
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

  let userId;
  try {
    userId = await createUser({
      email,
      password: hashedPassword,
      name,
      gender,
      birth,
      address,
      detailAddress,
      phoneNumber,
    });
  } catch (error: any) {
    if (error.code === "P2002" || error.message?.includes("email")) {
      throw new DuplicateUserEmailError("이미 존재하는 이메일입니다.", body);
    }
    throw error;
  }

  if (Array.isArray(preferences) && preferences.length > 0) {
    await createUserFavorCategories(userId, preferences);
  }

  return { 
    userId,
    preferences: [] 
  };
};