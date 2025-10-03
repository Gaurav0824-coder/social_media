import User from "../models/User.js";
import Post from "../models/Post.js";

// Get profile by username
export const getUserProfile = async (req, res) => {
  const user = await User.findOne({ username: req.params.username }).select(
    "-password"
  );
  if (!user) return res.status(404).json({ message: "User not found" });

  const posts = await Post.find({ user: user._id })
    .sort({ createdAt: -1 })
    .populate("user", "username profilePicture")
    .populate("comments.user", "username profilePicture");

  res.json({ profile: user, posts });
};
