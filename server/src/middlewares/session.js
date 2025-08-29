const jwt = require("jsonwebtoken");
const pool = require("../db/pool");
const { createAccessToken, createRefreshToken } = require("../utils/token");
const { cookieOptions } = require("../helpers/cookie");

const sessionMiddleware = async (req, res, next) => {
  try {
    const accessToken = req.headers.authorization?.split(" ")[1];
    const refreshToken = req.cookies.refreshToken;

    // token verification
    if (!accessToken && !refreshToken)
      return res.status(401).json({ message: "Unauthorized" });

    // access token verification
    if (accessToken) {
      try {
        // verify access token
        const { id } = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
        // if access token is valid, set userId and proceed

        // check if the userId is in the database
        const { rows } = await pool.query(
          `SELECT id FROM "Users" WHERE id = $1`,
          [id]
        );
        if (!rows[0])
          return res.status(404).json({ message: "User not found" });

        // set userId in req
        req.userId = id;

        return next();
      } catch (error) {
        if (!refreshToken)
          return res
            .status(401)
            .json({ message: "Invalid or expired access token" });
      }
    }

    // refresh token verification
    if (refreshToken) {
      try {
        // verify refresh token
        const { id } = jwt.verify(
          refreshToken,
          process.env.REFRESH_TOKEN_SECRET
        );

        // check if the userId is in the database
        const { rows } = await pool.query(
          `SELECT id FROM "Users" WHERE id = $1`,
          [id]
        );
        if (!rows[0])
          return res.status(404).json({ message: "User not found" });

        // create new access and refresh tokens
        const newAccessToken = createAccessToken(id);
        const newRefreshToken = createRefreshToken(id);

        // set new tokens in response
        res.cookie("refreshToken", newRefreshToken, cookieOptions);
        res.setHeader("access-token", `Bearer ${newAccessToken}`);
        req.userId = id;

        return next();
      } catch (error) {
        return res
          .status(401)
          .json({ message: "Invalid or expired refresh token" });
      }
    }
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = sessionMiddleware;
