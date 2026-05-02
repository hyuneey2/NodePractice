import { Request, Response } from "express";
import { createStoreService } from "../services/store.service.js";

export const createStore = async (req: Request, res: Response) => {
  try {
    const regionId = Number(req.params.regionId);
    const result = await createStoreService(regionId, req.body);

    return res.status(201).json({
      message: "가게 추가 성공",
      result,
    });
  } catch (error: any) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "서버 오류가 발생했습니다.",
    });
  }
};