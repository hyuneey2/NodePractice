import { Request, Response } from "express";
import {
  createMissionService,
  challengeMissionService,
} from "../services/mission.service.js";

export const createMission = async (req: Request, res: Response) => {
  try {
    const storeId = Number(req.params.storeId);
    const result = await createMissionService(storeId, req.body);

    return res.status(201).json({
      message: "미션 추가 성공",
      result,
    });
  } catch (error: any) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "서버 오류가 발생했습니다.",
    });
  }
};

export const challengeMission = async (req: Request, res: Response) => {
  try {
    const missionId = Number(req.params.missionId);
    const userId = 1;

    const result = await challengeMissionService(userId, missionId);

    return res.status(201).json({
      message: "미션 도전 성공",
      result,
    });
  } catch (error: any) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "서버 오류가 발생했습니다.",
    });
  }
};