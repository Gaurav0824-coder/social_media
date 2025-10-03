import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getUserProfile } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { FaMapMarkerAlt } from "react-icons/fa";

const Profile = () => {
  const { username } = useParams();
  const { user: currentUser } = useAuth();

  const [profileData, setProfileData] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const BASE_URL = import.meta.env.VITE_BACKEND_URL;

  const fetchProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getUserProfile(username);
      setProfileData(data.profile);
      setUserPosts(data.posts);
    } catch (err) {
      setError(
        err.response?.data?.message || `Failed to load profile for @${username}`
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [username]);

  const isOwner = currentUser && currentUser.username === username;

  if (loading) return <div className="text-center p-8">Loading profile...</div>;
  if (error) return <div className="text-center p-8 text-red-600">{error}</div>;
  if (!profileData)
    return (
      <div className="text-center p-8 text-gray-500">
        Profile data not available.
      </div>
    );

  return (
    <div className="py-8">
      {/* Profile Header */}
      <div className="bg-white p-6 rounded-lg shadow-lg mb-8 max-w-3xl mx-auto">
        <div className="flex items-start space-x-6">
          <img
            src={`${BASE_URL}${profileData.profilePicture}`}
            alt={profileData.username}
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-gray-200"
          />
          <div className="flex-1 pt-2">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-light text-gray-900">
                {profileData.username}
              </h1>
              {isOwner && (
                <button className="px-4 py-1 text-sm text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50">
                  Edit Profile
                </button>
              )}
            </div>

            {/* Stats */}
            <div className="flex space-x-8 my-4 text-sm">
              <p>
                <strong>{userPosts.length}</strong> posts
              </p>
              <p>
                <strong>0</strong> followers
              </p>
              <p>
                <strong>0</strong> following
              </p>
            </div>

            {/* Bio */}
            <p className="text-md font-semibold mt-2">{profileData.fullName}</p>
            <p className="text-gray-600 mt-1">
              {profileData.bio || "No bio yet."}
            </p>
          </div>
        </div>
      </div>

      {/* User Posts */}
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6 border-b pb-2 max-w-3xl mx-auto">
        Posts ({userPosts.length})
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {userPosts.length > 0 ? (
          userPosts.map((post) => (
            <div
              key={post._id}
              className="bg-white border rounded-lg shadow-sm overflow-hidden"
            >
              <img
                src={`${BASE_URL}${post.imageUrl}`}
                alt={post.caption}
                className="w-full h-64 object-cover cursor-pointer"
              />
              <div className="p-3 text-sm">
                <p className="font-semibold">{post.likes.length} likes</p>
                <p className="text-gray-600">{post.comments.length} comments</p>
                {post.location && (
                  <p className="text-gray-500 flex items-center mt-1">
                    <FaMapMarkerAlt className="w-3 h-3 mr-1" />
                    {post.location}
                  </p>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 py-10">
            {isOwner
              ? "You have not shared any posts yet."
              : `@${username} has no posts.`}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
