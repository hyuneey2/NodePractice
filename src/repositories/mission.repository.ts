import { prisma } from "../db.config.js";

export const findStoreById = async (storeId: number) => {
  return await prisma.store.findUnique({
    where: {
      id: storeId,
    },
  });
};

export const insertMission = async (
  storeId: number,
  reward: number,
  deadline: string,
  missionSpec: string
) => {
  const mission = await prisma.mission.create({
    data: {
      storeId,
      reward,
      deadline: new Date(deadline),
      missionSpec,
    },
  });

  return mission.id;
};

export const findMissionById = async (missionId: number) => {
  return await prisma.mission.findUnique({
    where: {
      id: missionId,
    },
  });
};

export const findUserMission = async (
  userId: number,
  missionId: number
) => {
  return await prisma.userMission.findUnique({
    where: {
      userId_missionId: {
        userId,
        missionId,
      },
    },
  });
};

export const insertUserMission = async (
  userId: number,
  missionId: number
) => {
  const userMission = await prisma.userMission.create({
    data: {
      userId,
      missionId,
      status: "ONGOING",
    },
  });

  return userMission.id;
};

export const findStoreMissions = async (
  storeId: number,
  cursor: number
) => {
  return await prisma.mission.findMany({
    where: {
      storeId,
      id: {
        gt: cursor,
      },
    },
    select: {
      id: true,
      reward: true,
      deadline: true,
      missionSpec: true,
      store: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      id: "asc",
    },
    take: 5,
  });
};

export const findOngoingUserMissions = async (
  userId: number,
  cursor: number
) => {
  return await prisma.userMission.findMany({
    where: {
      userId,
      status: "ONGOING",
      id: {
        gt: cursor,
      },
    },
    select: {
      id: true,
      status: true,
      mission: {
        select: {
          id: true,
          reward: true,
          deadline: true,
          missionSpec: true,
          store: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
    orderBy: {
      id: "asc",
    },
    take: 5,
  });
};

export const completeUserMission = async (
  userId: number,
  missionId: number
) => {
  return await prisma.userMission.update({
    where: {
      userId_missionId: {
        userId,
        missionId,
      },
    },
    data: {
      status: "COMPLETE",
    },
  });
};