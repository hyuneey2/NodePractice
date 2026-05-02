import { pool } from "../db.config.js";

export const findRegionById = async (regionId: number) => {
  const [rows]: any = await pool.query(
    "SELECT * FROM region WHERE id = ?",
    [regionId]
  );

  return rows[0];
};

export const insertStore = async (
  regionId: number,
  name: string,
  address: string
) => {
  const [result]: any = await pool.query(
    `
    INSERT INTO store
    (region_id, name, address)
    VALUES (?, ?, ?)
    `,
    [regionId, name, address]
  );

  return result.insertId;
};