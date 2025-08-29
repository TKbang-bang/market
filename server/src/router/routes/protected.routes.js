const { Router } = require("express");
const { verify, logout } = require("../../controllers/session.controller");
const productsRouter = require("./products.routes");
const userRouter = require("./user.routes");

const protectedRouter = Router();

protectedRouter.get("/verify", verify);
protectedRouter.get("/logout", logout);

protectedRouter.use("/products", productsRouter);
protectedRouter.use("/users", userRouter);

module.exports = protectedRouter;
