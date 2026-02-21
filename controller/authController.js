const asyncHandler = require("express-async-handler");
const User = require("../model/User");
const { ErrorHandler } = require("../utils/errorHandler");

exports.register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) throw new ErrorHandler("Email already in use", 400);

  const user = await User.create({ username, email, password });

  const token = user.getJwtToken();
  res.cookie("token", token);
  res
    .status(201)
    .json({ success: true, message: "Registration successful", token, user });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user) throw new ErrorHandler("Invalid credentials", 401);

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new ErrorHandler("Invalid credentials", 401);

  const token = user.getJwtToken();
  res.cookie("token", token);
  user.password = undefined;
  res.json({
    success: true,
    message: "login successful",
    token,
    user: { id: user._id, email: user.email, username: user.username },
  });
});

exports.getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  res.json({ success: true, user });
});

exports.logout = asyncHandler(async (req, res) => {
  res.clearCookie("token");
  res.json({ success: true, message: "Logged out" });
});
