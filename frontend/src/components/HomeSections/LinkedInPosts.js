import React, { useEffect, useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import axios from "axios";

const LinkedInPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const maxLength = 300;

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/linkedin/linkedin_posts");
        setPosts(response.data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const truncateContent = (content) =>
    content.length > maxLength ? content.substring(0, maxLength) + "..." : content;

  if (loading) {
    return (
      <section className="relative py-40 text-white">
        <div className="absolute inset-0 w-full h-full bg-gray-900 z-0"></div>
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-9">LinkedIn Posts</h2>
          <p className="text-gray-400">Loading posts...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-10 text-white">
      {/* Dark background */}
      <div className="absolute inset-0 w-full h-full bg-gray-900 z-0"></div>

      {/* Header */}
      <div className="relative z-10 max-w-6xl mx-auto text-center mb-8">
        <h2 className="text-3xl font-bold text-shadow-lg mb-4">LinkedIn Posts</h2>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto relative z-10">
        {posts.length === 0 ? (
          <p className="text-gray-400">No posts available.</p>
        ) : (
          posts.map((post, index) => (
            <div
              key={index}
              className="p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow bg-gray-100 text-gray-900 border border-gray-200"
            >
              {/* LinkedIn Icon and Name */}
              <div className="flex items-center mb-4">
                <div className="w-14 h-14 flex items-center justify-center bg-blue-500 rounded-full text-white">
                  <FaLinkedin className="w-7 h-7" />
                </div>
                <div className="ml-4">
                  <h2 className="text-xl font-semibold">{post.name}</h2>
                  {/* Show that it's reposted by RET2 Systems, Inc. */}
                  {post.name !== "RET2 Systems, Inc." && (
                    <p className="text-sm text-gray-500">Reposted by RET2 Systems, Inc.</p>
                  )}
                </div>
              </div>

              {/* Post Content */}
              <p className="text-gray-700 text-left mb-4">{truncateContent(post.content)}</p>

              {/* Post Footer */}
              <div className="flex justify-between items-center">
                <a
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 font-medium hover:underline"
                >
                  Read More
                </a>
                <p className="text-sm text-gray-600">
                  {post.post_date} | {post.engagement_count} Likes
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default LinkedInPosts;
