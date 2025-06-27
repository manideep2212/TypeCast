const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const User = require("../models/User");

// Update stats when test is completed
router.post("/submit", auth, async (req, res) => {
  try {
    const { wpm, accuracy } = req.body;
    const user = await User.findById(req.user.id);
    user.testsTaken += 1;
    user.latestWPM = wpm;
    user.latestAccuracy = accuracy;
    await user.save();
    res.status(200).json({ message: "Test result saved" });
  } catch (err) {
    res.status(500).json({ error: "Failed to save test result" });
  }
});

// Get top users for leaderboard (sorted by latestWPM)
router.get("/leaderboard", async (req, res) => {
  try {
    const topUsers = await User.find()
      .sort({ latestWPM: -1 })
      .limit(10)
      .select("username latestWPM latestAccuracy");
    res.json(topUsers);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch leaderboard" });
  }
});

module.exports = router;
