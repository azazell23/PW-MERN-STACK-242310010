const db = require("../models");
const User = db.User;
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { Op } = require("sequelize");

exports.createUser = async (req, res) => {
  try {
    const username = (req.body.username || "").trim();
    const email = (req.body.email || "").trim().toLowerCase();
    const password = req.body.password || "";

    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Field username, email, and password is required.",
      });
    }

    const existingUser = await User.findOne({
      where: {
        [Op.or]: [{ username }, { email }],
      },
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message:
          existingUser.email === email
            ? "Email is already registered."
            : "Username is already taken.",
      });
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const userData = {
      username,
      email,
      password: hashedPassword,
      is_active: true,
    };

    const user = await User.create(userData);
    return res.status(201).json({
      success: true,
      message: "User registered successfully.",
      user,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Failed to register user, try again later.",
      error: err.message,
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;
    if (!userId)
      return res.status(400).json({
        success: false,
        message: "id field is not filled.",
      });

    const user = await User.findByPk(userId);

    if (!user)
      return res.status(404).json({
        success: false,
        message: `User with ID of: ${userId} not found.`,
      });

    await user.destroy();

    res.status(200).json({
      success: true,
      message: `User with ID: ${userId} successfully deleted.`,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete user, try again later.",
      error: err.message,
    });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const userId = req.params.id;
    if (!userId)
      return res.status(400).json({
        success: false,
        message: "id field is not filled.",
      });

    const user = await User.findByPk(userId);

    if (!user)
      return res.status(404).json({
        success: false,
        message: `User with ID of: ${userId} not found.`,
      });

    return res.status(200).json({
      success: true,
      message: "User found.",
      user,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Failed to get user, try again later.",
      error: err.message,
    });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const userId = req.params.id;
    const { password } = req.body;

    if (!userId || !password)
      return res.status(400).json({
        success: false,
        message: "id/password field is not filled.",
      });

    const user = await User.findByPk(userId);

    if (!user)
      return res.status(404).json({
        success: false,
        message: `User with ID of: ${userId} not found.`,
      });

    const updateData = { ...user };

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    updateData.password = hashedPassword;

    await user.update(updateData);

    return res.status(200).json({
      success: true,
      message: "User password successfully changed.",
      user,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Failed to change password, try again later.",
      error: err.message,
    });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    if (user.is_active === false) {
      return res.status(403).json({
        success: false,
        message: "Account is inactive. Please contact the administrator.",
      });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const userResponse = {
      id: user.id,
      email: user.email,
      username: user.username,
    };

    const jwtSecret = process.env.JWT_SECRET || "dev-secret-key";
    const accessToken = jwt.sign(userResponse, jwtSecret, {
      expiresIn: "6h",
    });

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      user: userResponse,
      accessToken,
    });
  } catch (error) {
    console.error("Error during login:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to login.",
      error: error.message,
    });
  }
};

exports.verifyAccess = async (req, res) => {
  try {
    const { accessToken } = req.body;
    if (!accessToken) {
      return res.status(401).json({
        success: false,
        message: "Access token doesn't exist, please login again",
      });
    }

    const decoded = jwt.verify(accessToken, process.env.JWT_SECRET);

    const user = {
      id: decoded.id,
      email: decoded.email,
      username: decoded.username,
    };

    return res.status(200).json({
      success: true,
      message: "AccessToken successfully verified",
      user: user,
      expiresIn: decoded.exp,
    });
  } catch (err) {
    console.log("Error verifying token: ", err.message);
    return res.status(500).json({
      success: false,
      message: "Failed to verify accessToken",
      error: err.message,
    });
  }
};
