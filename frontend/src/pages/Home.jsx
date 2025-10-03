import React, { useEffect, useState } from "react";
import { getFeed } from "../services/api";
import PostCard from "../components/PostCard";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFeed = async () => {
    try {
      const data = await getFeed();
      setPosts(data);
    } catch (err) {
      console.error("Error fetching feed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeed();
  }, []);

  const handlePostUpdate = (postId, updates) => {
    setPosts((prev) =>
      prev.map((p) => (p._id === postId ? { ...p, ...updates } : p))
    );
  };

  if (loading) return <div className="text-center p-8">Loading feed...</div>;

  return (
    <div className="space-y-6">
      {posts.length > 0 ? (
        posts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
            onPostUpdate={handlePostUpdate}
          />
        ))
      ) : (
        <div className="text-center text-gray-500 py-10">
          No posts available.
        </div>
      )}
    </div>
  );
};

export default Home;
