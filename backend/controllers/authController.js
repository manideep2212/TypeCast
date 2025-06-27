const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.signup = async (req, res) => {
  try {
    const { username, password } = req.body;
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hash });
    res.status(201).json({ message: "User created" });
  } catch (err) {
    res.status(400).json({ error: "Username already taken" });
  }
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
  res.json({ token, username: user.username });
};

exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json({
    username: user.username,
    testsTaken: user.testsTaken,
    latestWPM: user.latestWPM,
    latestAccuracy: user.latestAccuracy,
  });
};

exports.updateStats = async (req, res) => {
  const { wpm, accuracy } = req.body;
  const user = await User.findById(req.user.id);
  user.testsTaken += 1;
  user.latestWPM = wpm;
  user.latestAccuracy = accuracy;
  await user.save();
  res.json({ message: "Stats updated" });
};
