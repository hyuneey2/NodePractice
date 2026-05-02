import { pool } from "../db.config.js";

export const findStoreById = async (storeId: number) => {
  const [rows]: any = await pool.query(
    "SELECT * FROM store WHERE id = ?",
    [storeId]
  );

  return rows[0];
};

export const insertReview = async (
  userId: number,
  storeId: number,
  score: number,
  body: string
) => {
  const [result]: any = await pool.query(
    `
    INSERT INTO review
    (user_id, store_id, score, body)
    VALUES (?, ?, ?, ?)
    `,
    [userId, storeId, score, body]
  );

  return result.insertId;
};