const {
  creatingProduct,
  gettingAllProducts,
} = require("../services/products.service");
const { getUserById } = require("../services/users.service");

const createProduct = async (req, res) => {
  try {
    const { filename } = req.file;
    // data from client
    const { name, price, stock } = req.body;

    // check if the user is allowred to create a product
    const user = await getUserById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.role !== "admin" && user.role !== "manager")
      return res.status(403).json({ message: "You are not authorized" });

    await creatingProduct(name, filename, price, stock, req.userId);

    return res.status(201).json({ message: "Product created successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await gettingAllProducts();

    return res.status(200).json({ products });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = { createProduct, getAllProducts };
