// frontend/src/components/CreatePostModal.jsx

import React, { useState } from "react";
import { createPost } from "../services/api";

const CreatePostModal = ({ onClose, onPostCreated }) => {
  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!file) {
      setError("Please select an image to post.");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);
    formData.append("caption", caption);
    formData.append("location", location);

    setLoading(true);
    try {
      const newPost = await createPost(formData);
      onPostCreated(newPost); // Add new post to the feed
      setCaption("");
      setLocation("");
      setFile(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create post.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-2xl w-full max-w-lg">
        {/* Modal Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Create New Post</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-xl font-bold"
          >
            &times;
          </button>
        </div>

        {/* Error Message */}
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Upload Image
            </label>
            <input
              type="file"
              onChange={handleFileChange}
              accept="image/*"
              className="w-full border p-2 rounded-md"
              required
            />
            {file && (
              <p className="text-xs text-gray-500 mt-1">
                File selected: {file.name}
              </p>
            )}
          </div>

          {/* Caption */}
          <div>
            <textarea
              placeholder="Write a caption..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full border p-3 rounded-md focus:ring-blue-500"
              rows="3"
            />
          </div>

          {/* Location */}
          <div>
            <input
              type="text"
              placeholder="Add location (optional)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border p-3 rounded-md focus:ring-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-400 transition"
          >
            {loading ? "Posting..." : "Share Post"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePostModal;
