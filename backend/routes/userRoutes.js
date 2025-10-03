import express from "express";
import User from "../models/User.js";
import Post from "../models/Post.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get user profile
router.get("/:username", protect, async (req, res, next) => {
  try {
    const user = await User.findOne({ username: req.params.username }).select(
      "-password"
    );
    if (!user) return res.status(404).json({ message: "User not found" });

    const posts = await Post.find({ user: user._id })
      .populate("user", "username profilePicture")
      .populate("comments.user", "username")
      .sort({ createdAt: -1 });
    res.json({ profile: user, posts });
  } catch (err) {
    next(err);
  }
});

export default router;
