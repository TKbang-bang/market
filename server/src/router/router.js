const { Router } = require("express");
const authRouter = require("./routes/auth.routes");
const protectedRouter = require("./routes/protected.routes");
const sessionMiddleware = require("../middlewares/session");

const router = Router();

router.use("/auth", authRouter);
router.use("/protected", sessionMiddleware, protectedRouter);

module.exports = router;
