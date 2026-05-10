import { Router } from "express";
import {
  createStore,
  handleListStoreReviews,
} from "../controllers/store.controller.js";

const router = Router();

router.post("/regions/:regionId/stores", createStore);
router.get("/stores/:storeId/reviews", handleListStoreReviews);

export default router;