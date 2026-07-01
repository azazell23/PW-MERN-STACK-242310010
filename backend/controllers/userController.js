const db = require("../models");
const User = db.User;
const bcrypt = require("bcrypt");

exports.createUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Field username, email, and password is required.",
      });
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const userData = {
      username,
      email,
      password: hashedPassword,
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
