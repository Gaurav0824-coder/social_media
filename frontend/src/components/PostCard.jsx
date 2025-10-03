import React, { useState } from "react";
import { toggleLike, addComment } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { FaHeart, FaRegHeart, FaTimes } from "react-icons/fa";

const PostCard = ({ post, onPostUpdate }) => {
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);

  const isLiked = post.likes.includes(user._id);
  const BASE_URL = import.meta.env.VITE_BACKEND_URL;

  const handleLike = async () => {
    try {
      const updatedLikes = await toggleLike(post._id);
      onPostUpdate(post._id, { likes: updatedLikes });
    } catch (err) {
      console.error("Error toggling like:", err);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmittingComment(true);
    try {
      const updatedComments = await addComment(post._id, commentText.trim());
      onPostUpdate(post._id, { comments: updatedComments });
      setCommentText("");
    } catch (err) {
      console.error("Error adding comment:", err);
    } finally {
      setSubmittingComment(false);
    }
  };

  return (
    <>
      <div className="bg-white border rounded-lg shadow-md mb-6 w-full max-w-xl mx-auto">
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

        <div className="w-full">
          <img
            src={`${BASE_URL}${post.imageUrl}`}
            alt={post.caption}
            className="w-full object-cover max-h-96 cursor-pointer"
            onClick={() => setIsModalOpen(true)}
          />
        </div>

        <div className="p-3">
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
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-gray-600 text-sm hover:underline"
            >
              View Comments
            </button>
          </div>
          <p className="font-semibold text-sm mb-2">
            {post.likes.length} {post.likes.length === 1 ? "like" : "likes"}
          </p>
          <p className="text-sm mb-1">
            <span className="font-semibold mr-1">{post.user.username}</span>
            {post.caption}
          </p>
          <p className="text-xs text-gray-500 cursor-pointer">
            View all {post.comments.length} comments
          </p>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl p-6 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Comments</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-500 hover:text-gray-800 text-xl"
              >
                <FaTimes />
              </button>
            </div>

            <div className="flex mb-4">
              <img
                src={`${BASE_URL}${post.imageUrl}`}
                alt={post.caption}
                className="w-24 h-24 object-cover rounded mr-4"
              />
              <div>
                <p>
                  <span className="font-semibold">{post.user.username}</span>{" "}
                  {post.caption}
                </p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto mb-4 max-h-80">
              {post.comments.length > 0 ? (
                post.comments.map((c, idx) => (
                  <p key={idx} className="text-sm mb-2">
                    <span className="font-semibold mr-1">
                      {c.user.username}
                    </span>
                    {c.text}
                  </p>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No comments yet.</p>
              )}
            </div>

            <form onSubmit={handleCommentSubmit} className="flex">
              <input
                type="text"
                placeholder="Add a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="flex-1 border rounded-l-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                disabled={submittingComment}
              />
              <button
                type="submit"
                className={`px-4 py-2 bg-blue-500 text-white rounded-r-md hover:bg-blue-600 ${
                  submittingComment ? "opacity-50 cursor-not-allowed" : ""
                }`}
                disabled={submittingComment}
              >
                Post
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default PostCard;
