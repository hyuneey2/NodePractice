import { pool } from "../db.config.js";

export const findStoreById = async (storeId: number) => {
  const [rows]: any = await pool.query(
    "SELECT * FROM store WHERE id = ?",
    [storeId]
  );

  return rows[0];
};

export const insertMission = async (
  storeId: number,
  reward: number,
  deadline: string,
  missionSpec: string
) => {
  const [result]: any = await pool.query(
    `
    INSERT INTO mission
    (store_id, reward, deadline, mission_spec)
    VALUES (?, ?, ?, ?)
    `,
    [storeId, reward, deadline, missionSpec]
  );

  return result.insertId;
};

export const findMissionById = async (missionId: number) => {
  const [rows]: any = await pool.query(
    "SELECT * FROM mission WHERE id = ?",
    [missionId]
  );

  return rows[0];
};

export const findUserMission = async (userId: number, missionId: number) => {
  const [rows]: any = await pool.query(
    `
    SELECT * FROM user_mission
    WHERE user_id = ? AND mission_id = ?
    `,
    [userId, missionId]
  );

  return rows[0];
};

export const insertUserMission = async (
  userId: number,
  missionId: number
) => {
  const [result]: any = await pool.query(
    `
    INSERT INTO user_mission
    (user_id, mission_id, status)
    VALUES (?, ?, 'ONGOING')
    `,
    [userId, missionId]
  );

  return result.insertId;
};