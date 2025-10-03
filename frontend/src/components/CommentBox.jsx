// frontend/src/components/PostCard.jsx

import React from "react";
import { toggleLike } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import CommentBox from "./CommentBox";

const PostCard = ({ post, onPostUpdate }) => {
  const { user } = useAuth();

  // Check if the current user has liked this post
  const isLiked = post.likes.includes(user._id);

  // Backend URL for images
  const BASE_URL = import.meta.env.VITE_BACKEND_URL;

  // Handle like/unlike
  const handleLike = async () => {
    try {
      const updatedLikes = await toggleLike(post._id);
      onPostUpdate(post._id, { likes: updatedLikes });
    } catch (error) {
      console.error("Error toggling like:", error);
    }
  };

  return (
    <div className="bg-white border rounded-lg shadow-md mb-6 w-full max-w-xl mx-auto">
      {/* Post Header */}
      <div className="flex items-center p-3 border-b">
        <img
          src={`${BASE_URL}${post.user.profilePicture}`}
          alt={post.user.username}
          className="w-10 h-10 rounded-full mr-3 object-cover"
        />
        <span className="font-semibold text-gray-800">
          {post.user.username}
        </span>
      </div>

      {/* Post Image */}
      <div className="w-full">
        <img
          src={`${BASE_URL}${post.imageUrl}`}
          alt={post.caption}
          className="w-full object-cover max-h-96"
        />
      </div>

      {/* Post Actions and Info */}
      <div className="p-3">
        {/* Like Button */}
        <div className="flex items-center space-x-3 mb-2">
          <button
            onClick={handleLike}
            className="focus:outline-none text-xl transition-transform transform hover:scale-110"
          >
            {isLiked ? (
              <FaHeart className="text-red-500" />
            ) : (
              <FaRegHeart className="text-gray-500 hover:text-red-400" />
            )}
          </button>
        </div>

        {/* Like Count */}
        <p className="font-semibold text-sm mb-2">
          {post.likes.length} {post.likes.length === 1 ? "like" : "likes"}
        </p>

        {/* Post Caption */}
        <p className="text-sm mb-1">
          <span className="font-semibold mr-1">{post.user.username}</span>
          {post.caption}
        </p>

        {/* Comment Box */}
        <CommentBox
          postId={post._id}
          comments={post.comments}
          onCommentAdded={(postId, comment) => {
            // Update the post's comments in parent state
            onPostUpdate(postId, { comments: [...post.comments, comment] });
          }}
        />
      </div>
    </div>
  );
};

export default PostCard;
