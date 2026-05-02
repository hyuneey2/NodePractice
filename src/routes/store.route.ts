import { Router } from "express";
import { createStore } from "../controllers/store.controller.js";

const router = Router();

router.post("/regions/:regionId/stores", createStore);

export default router;