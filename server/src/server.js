require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const router = require("./router/router");

// create express app
const app = express();

// setters
app.set("port", process.env.PORT || 3000);

// middlewares
app.use(
  cors({
    origin: `${process.env.CLIENT_URL}`,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    exposedHeaders: ["access-token"],
  })
);
app.use(express.json());
app.use(cookieParser());

// routes
app.use(router);

// starting server
app.listen(app.get("port"), () => {
  console.log(`Server on port ${app.get("port")}`);
});
