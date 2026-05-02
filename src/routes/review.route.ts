import { Router } from "express";
import { createReview } from "../controllers/review.controller.js";

const router = Router();

router.post("/stores/:storeId/reviews", createReview);

export default router;