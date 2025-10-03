import express from "express";
import Post from "../models/Post.js";
import { protect } from "../middleware/authMiddleware.js";
import User from "../models/User.js";

const router = express.Router();

// Create post
router.post("/", protect, async (req, res, next) => {
  try {
    const { imageUrl, caption, location } = req.body; // For simplicity, imageUrl string
    const post = await Post.create({
      user: req.user._id,
      imageUrl,
      caption,
      location,
    });
    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
});

// Get feed
router.get("/", protect, async (req, res, next) => {
  try {
    const posts = await Post.find()
      .populate("user", "username profilePicture")
      .populate("comments.user", "username")
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    next(err);
  }
});

// Like/unlike
router.put("/:id/like", protect, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const idx = post.likes.indexOf(req.user._id);
    if (idx === -1) post.likes.push(req.user._id);
    else post.likes.splice(idx, 1);

    await post.save();
    res.json(post.likes);
  } catch (err) {
    next(err);
  }
});

// Comment
router.put("/:id/comment", protect, async (req, res, next) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: "Comment required" });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments.push({ user: req.user._id, text });
    await post.save();
    const populatedPost = await post.populate("comments.user", "username");
    res.json(populatedPost.comments);
  } catch (err) {
    next(err);
  }
});

export default router;
