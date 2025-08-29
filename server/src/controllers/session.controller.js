const verify = async (req, res) => {
  try {
    if (!req.userId) return res.status(401).json({ message: "Unauthorized" });

    return res.status(200).json({ message: "Be a good user" });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const logout = async (req, res) => {
  try {
    req.userId = null;
    return res
      .clearCookie("refreshToken")
      .status(200)
      .json({ message: "Logout" });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = { verify, logout };
