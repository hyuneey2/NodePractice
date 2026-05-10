import {
  findStoreById,
  insertMission,
  findMissionById,
  findUserMission,
  insertUserMission,
  findStoreMissions,
  findOngoingUserMissions,
  completeUserMission,
} from "../repositories/mission.repository.js";

export const createMissionService = async (storeId: number, body: any) => {
  const { reward, deadline, missionSpec } = body;

  if (!storeId || !reward || !deadline || !missionSpec) {
    const error: any = new Error("미션 생성에 필요한 값이 누락되었습니다.");
    error.statusCode = 400;
    throw error;
  }

  const store = await findStoreById(storeId);

  if (!store) {
    const error: any = new Error("존재하지 않는 가게입니다.");
    error.statusCode = 404;
    throw error;
  }

  const missionId = await insertMission(storeId, reward, deadline, missionSpec);

  return { missionId };
};

export const challengeMissionService = async (
  userId: number,
  missionId: number
) => {
  const mission = await findMissionById(missionId);

  if (!mission) {
    const error: any = new Error("존재하지 않는 미션입니다.");
    error.statusCode = 404;
    throw error;
  }

  const existing = await findUserMission(userId, missionId);

  if (existing) {
    const error: any = new Error("이미 도전 중인 미션입니다.");
    error.statusCode = 409;
    throw error;
  }

  const userMissionId = await insertUserMission(userId, missionId);

  return { userMissionId };
};

export const listStoreMissionsService = async (
  storeId: number,
  cursor: number
) => {
  const store = await findStoreById(storeId);

  if (!store) {
    const error: any = new Error("존재하지 않는 가게입니다.");
    error.statusCode = 404;
    throw error;
  }

  const missions = await findStoreMissions(storeId, cursor);

  return responseWithCursor(missions);
};

export const listOngoingMissionsService = async (
  userId: number,
  cursor: number
) => {
  const missions = await findOngoingUserMissions(userId, cursor);

  return responseWithCursor(missions);
};

export const completeMissionService = async (
  userId: number,
  missionId: number
) => {
  const userMission = await findUserMission(userId, missionId);

  if (!userMission) {
    const error: any = new Error("진행 중인 미션이 아닙니다.");
    error.statusCode = 404;
    throw error;
  }

  if (userMission.status === "COMPLETE") {
    const error: any = new Error("이미 완료된 미션입니다.");
    error.statusCode = 409;
    throw error;
  }

  const completed = await completeUserMission(userId, missionId);

  return {
    userMissionId: completed.id,
    status: completed.status,
  };
};

const responseWithCursor = (data: any[]) => {
  const lastItem = data[data.length - 1];

  return {
    data,
    pagination: {
      cursor: lastItem ? lastItem.id : null,
    },
  };
};