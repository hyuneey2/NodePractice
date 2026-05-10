import { Router } from "express";
import {
  createMission,
  challengeMission,
  listStoreMissions,
  listOngoingMissions,
  completeMission,
} from "../controllers/mission.controller.js";

const router = Router();

router.post("/stores/:storeId/missions", createMission);
router.post("/missions/:missionId/challenge", challengeMission);

router.get("/stores/:storeId/missions", listStoreMissions);
router.get("/users/:userId/missions/ongoing", listOngoingMissions);
router.patch("/users/:userId/missions/:missionId/complete", completeMission);

export default router;