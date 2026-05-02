import { Request, Response } from "express";
import { signupUser } from "../services/user.service.js";

export const signup = async (req: Request, res: Response) => {
  try {
    const result = await signupUser(req.body);

    return res.status(201).json({
      message: "회원가입 성공",
      result,
    });
  } catch (error: any) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "서버 오류가 발생했습니다.",
    });
  }
};