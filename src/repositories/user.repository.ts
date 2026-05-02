import { pool } from "../db.config.js";

export const createUser = async (user: any) => {
  const [result]: any = await pool.query(
    `
    INSERT INTO \`user\`
    (email, password, name, gender, birth, address, detail_address, phone_number)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      user.email,
      user.password,
      user.name,
      user.gender,
      user.birth,
      user.address,
      user.detailAddress,
      user.phoneNumber,
    ]
  );

  return result.insertId;
};

export const createUserFavorCategories = async (
  userId: number,
  preferences: number[]
) => {
  const values = preferences.map((categoryId) => [userId, categoryId]);

  await pool.query(
    `
    INSERT INTO user_favor_category
    (user_id, food_category_id)
    VALUES ?
    `,
    [values]
  );
};