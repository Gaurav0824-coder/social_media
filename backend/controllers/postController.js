import Post from "../models/Post.js";
import User from "../models/User.js";

// Create Post
export const createPost = async (req, res) => {
  const { caption, location } = req.body;
  const imageUrl = `/uploads/${req.file.filename}`;

  const post = await Post.create({
    user: req.user._id,
    imageUrl,
    caption,
    location,
  });

  const populatedPost = await post.populate("user", "username profilePicture");
  res.status(201).json(populatedPost);
};

// Get Feed
export const getFeed = async (req, res) => {
  const posts = await Post.find({})
    .sort({ createdAt: -1 })
    .populate("user", "username profilePicture")
    .populate("comments.user", "username profilePicture");
  res.json(posts);
};

// Like / Unlike
export const toggleLike = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  if (post.likes.includes(req.user._id)) {
    post.likes.pull(req.user._id);
  } else {
    post.likes.push(req.user._id);
  }

  await post.save();
  res.json(post.likes);
};
