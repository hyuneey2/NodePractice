import { Router } from "express";
import {
  createMission,
  challengeMission,
} from "../controllers/mission.controller.js";

const router = Router();

router.post("/stores/:storeId/missions", createMission);
router.post("/missions/:missionId/challenge", challengeMission);

export default router;