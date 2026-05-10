import { Request, Response, NextFunction } from "express";
import {
  createMissionService,
  challengeMissionService,
  listStoreMissionsService,
  listOngoingMissionsService,
  completeMissionService,
} from "../services/mission.service.js";

export const createMission = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const storeId = Number(req.params.storeId);
    const result = await createMissionService(storeId, req.body);

    res.status(201).json({
      message: "미션 추가 성공",
      result,
    });
  } catch (error) {
    next(error);
  }
};

export const challengeMission = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const missionId = Number(req.params.missionId);
    const userId = 1;

    const result = await challengeMissionService(userId, missionId);

    res.status(201).json({
      message: "미션 도전 성공",
      result,
    });
  } catch (error) {
    next(error);
  }
};

export const listStoreMissions = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const storeId = Number(req.params.storeId);

    const cursor =
      typeof req.query.cursor === "string"
        ? Number(req.query.cursor)
        : 0;

    const result = await listStoreMissionsService(storeId, cursor);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const listOngoingMissions = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = Number(req.params.userId);

    const cursor =
      typeof req.query.cursor === "string"
        ? Number(req.query.cursor)
        : 0;

    const result = await listOngoingMissionsService(userId, cursor);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const completeMission = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = Number(req.params.userId);
    const missionId = Number(req.params.missionId);

    const result = await completeMissionService(userId, missionId);

    res.status(200).json({
      message: "미션 완료 처리 성공",
      result,
    });
  } catch (error) {
    next(error);
  }
};