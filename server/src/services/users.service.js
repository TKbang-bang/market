const pool = require("../db/pool");
const bcrypt = require("bcrypt");

const getUserByEmail = async (email) => {
  try {
    if (!email) throw new Error("Email is required");

    const { rows } = await pool.query(
      `SELECT * FROM "Users" WHERE email = $1`,
      [email]
    );

    return rows[0] || null;
  } catch (error) {
    throw new Error(error);
  }
};

const createUser = async (name, email, password) => {
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      `INSERT INTO "Users" (name, email, password) VALUES ($1, $2, $3) RETURNING *`,
      [name, email, hashedPassword]
    );

    return rows[0].id;
  } catch (error) {
    throw new Error(error);
  }
};

const getUserById = async (id) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, name, email, role FROM "Users" WHERE id = $1`,
      [id]
    );

    return rows[0] || null;
  } catch (error) {
    throw new Error(error);
  }
};

const createUserPro = async (name, email, password, code) => {
  try {
    let role;
    if (code == process.env.ADMIN_CODE) role = "admin";
    else if (code == process.env.MANAGER_CODE) role = "manager";
    else return { ok: false, message: "Invalid code" };

    const hashedPassword = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      `INSERT INTO "Users" (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *`,
      [name, email, hashedPassword, role]
    );

    return { ok: true, id: rows[0].id };
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = {
  getUserByEmail,
  createUser,
  getUserById,
  createUserPro,
};
