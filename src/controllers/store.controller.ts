import { Request, Response, NextFunction } from "express";
import {
  createStoreService,
  listStoreReviews,
} from "../services/store.service.js";

export const createStore = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const regionId = Number(req.params.regionId);
    const result = await createStoreService(regionId, req.body);

    res.status(201).json({
      message: "가게 추가 성공",
      result,
    });
  } catch (error) {
    next(error);
  }
};

export const handleListStoreReviews = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const storeId = parseInt(req.params.storeId as string, 10);

    const cursor =
      typeof req.query.cursor === "string"
        ? parseInt(req.query.cursor, 10)
        : 0;

    const reviews = await listStoreReviews(storeId, cursor);

    res.status(200).json(reviews);
  } catch (err) {
    next(err);
  }
};