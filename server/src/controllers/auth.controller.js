const {
  getUserByEmail,
  createUser,
  createUserPro,
} = require("../services/users.service");
const { createAccessToken, createRefreshToken } = require("../utils/token");
const { cookieOptions } = require("../helpers/cookie");
const bcrypt = require("bcrypt");

const signup = async (req, res) => {
  try {
    // credentials from the client
    const { name, email, password } = req.body;

    // check if the email is already registered
    const existEmail = await getUserByEmail(email);
    if (existEmail)
      return res.status(409).json({ message: "Email already registered" });

    // create a new user
    const id = await createUser(name, email, password);

    // creating tokens
    const accessToken = createAccessToken(id);
    const refreshToken = createRefreshToken(id);

    return res
      .cookie("refreshToken", refreshToken, cookieOptions)
      .status(200)
      .json({ accessToken });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const login = async (req, res) => {
  try {
    // credentials from the client
    const { email, password } = req.body;

    // check if the email is already registered
    const existEmail = await getUserByEmail(email);
    if (!existEmail)
      return res.status(404).json({ message: "Email not registered" });

    // check if the password is correct
    const passwordMatch = await bcrypt.compare(password, existEmail.password);
    if (!passwordMatch)
      return res.status(400).json({ message: "Password is incorrect" });

    // creating tokens
    const accessToken = createAccessToken(existEmail.id);
    const refreshToken = createRefreshToken(existEmail.id);

    return res
      .cookie("refreshToken", refreshToken, cookieOptions)
      .status(200)
      .json({ accessToken });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const signupPro = async (req, res) => {
  try {
    const { code } = req.params;
    const { name, email, password } = req.body;

    // check if the email is already registered
    const existEmail = await getUserByEmail(email);
    if (existEmail)
      return res.status(409).json({ message: "Email already registered" });

    const user = await createUserPro(name, email, password, code);
    if (!user.ok) return res.status(400).json({ message: user.message });

    // creating tokens
    const accessToken = createAccessToken(user.id);
    const refreshToken = createRefreshToken(user.id);

    return res
      .cookie("refreshToken", refreshToken, cookieOptions)
      .status(200)
      .json({ accessToken });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  signup,
  login,
  signupPro,
};
