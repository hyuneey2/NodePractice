import bcrypt from "bcryptjs";
import { createUser, createUserFavorCategories } from "../repositories/user.repository.js";
import {
  UserSignUpRequest,
  UserSignUpResponse,
  UserUpdateMyInfoRequest,
  UserUpdateMyInfoResponse,
} from "../dtos/user.dto.js";
import { DuplicateUserEmailError } from "../common/errors/error.js";
import { prisma } from "../db.config.js";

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
    preferences: [],
  };
};

export const UpdateMyInfo = async (
  userId: number,
  body: UserUpdateMyInfoRequest
): Promise<UserUpdateMyInfoResponse> => {
  const updateData: any = {};

  if (body.name !== undefined) {
    updateData.name = body.name;
  }

  if (body.gender !== undefined) {
    updateData.gender = body.gender;
  }

  if (body.birth !== undefined) {
    updateData.birth = new Date(body.birth);
  }

  if (body.address !== undefined) {
    updateData.address = body.address;
  }

  if (body.detailAddress !== undefined) {
    updateData.detailAddress = body.detailAddress;
  }

  if (body.phoneNumber !== undefined) {
    updateData.phoneNumber = body.phoneNumber;
  }

  const user = await prisma.user.update({
    where: {
      id: userId,
    },
    data: updateData,
  });

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    gender: user.gender,
    birth: user.birth,
    address: user.address,
    detailAddress: user.detailAddress,
    phoneNumber: user.phoneNumber,
  };
};