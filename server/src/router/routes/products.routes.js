const { Router } = require("express");
const {
  createProduct,
  getAllProducts,
} = require("../../controllers/products.controller");
const upload = require("../../utils/multer");

const productsRouter = Router();

productsRouter.post("/", upload.single("image"), createProduct);
productsRouter.get("/", getAllProducts);

module.exports = productsRouter;
