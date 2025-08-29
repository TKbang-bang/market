const { Router } = require("express");
const {
  signup,
  login,
  signupPro,
} = require("../../controllers/auth.controller");

const authRouter = Router();

authRouter.post("/signup", signup);
authRouter.post("/signup/:code", signupPro);
authRouter.post("/login", login);

module.exports = authRouter;
