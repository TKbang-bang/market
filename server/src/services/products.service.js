const pool = require("../db/pool");

const creatingProduct = async (name, picture, price, stock, userId) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const { rows } = await client.query(
      `INSERT INTO "Products" (name, picture, price, stock) 
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
      [name, picture, parseFloat(price), parseInt(stock)]
    );

    await client.query(
      `INSERT INTO "Logs" (user_id, action, affected_id, affected_type) 
       VALUES ($1, $2, $3, $4)`,
      [userId, "create", rows[0].id, "product"]
    );

    await client.query("COMMIT");
    return;
    // return rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw new Error(error);
  } finally {
    client.release();
  }
};

const gettingAllProducts = async () => {
  try {
    const { rows } = await pool.query(`SELECT * FROM "Products"`);
    return rows;
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = { creatingProduct, gettingAllProducts };
