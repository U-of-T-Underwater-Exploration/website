import React, { useEffect, useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import axios from "axios";
import config from "../../config";
import Loader from "../Loader";

const LinkedInPosts = () => {
  const [posts, setPosts] = useState([]);
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPostsAndCompany = async () => {
      try {
        // Fetch posts
        const postsResponse = await axios.get(
          config.API_URL + "/linkedin/linkedin_posts"
        );
        setPosts(postsResponse.data);

        // Fetch company
        const companyResponse = await axios.get(
          config.API_URL + "/linkedin/linkedin_company"
        );
        setCompany(companyResponse.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPostsAndCompany();
  }, []);

  const getCompanyPfp = (name) => {
    return company && company.name === name ? company.pfp : null;
  };

  if (loading) {
    return (
      <section className="relative py-40 text-white transition-all">
        <div className="absolute inset-0 w-full h-full bg-gray-900 z-0"></div>
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-blue-400 text-shadow-lg mb-20">
            LinkedIn Posts
          </h2>
          <div className="flex items-center justify-center">
            <Loader />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-10 text-white transition-all">
      {/* Dark background */}
      <div className="absolute inset-0 w-full h-full bg-gray-900 z-0"></div>

      {/* Header */}
      <div className="relative z-10 max-w-6xl mx-auto text-center mb-8">
        <h2 className="text-3xl font-extrabold text-blue-400 text-shadow-lg mb-20">
          LinkedIn Posts
        </h2>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto relative z-10">
        {posts.length === 0 ? (
          <p className="text-gray-400">No posts available.</p>
        ) : (
          posts.map((post, index) => (
            <div
              key={index}
              className="p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow bg-blue-100 text-gray-900 border border-gray-200"
            >
              {/* LinkedIn Icon and Name */}
              <div className="flex items-center mb-4">
                <div className="w-14 h-14 flex items-center justify-center bg-blue-500 rounded-full overflow-hidden">
                  {getCompanyPfp(post.name) ? (
                    <img
                      src={getCompanyPfp(post.name)}
                      alt={post.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <FaLinkedin className="w-7 h-7 text-white" />
                  )}
                </div>
                <div className="ml-4">
                  <h2 className="text-xl font-semibold">{post.name}</h2>
                  {/* Show that it's reposted by the retrieved company name */}
                  {company && post.name !== company.name && (
                    <p className="text-sm text-gray-500">
                      Reposted by {company.name}
                    </p>
                  )}
                </div>
              </div>

              {/* Post Content */}
              <p className="text-gray-700 text-left mb-4 line-clamp-5">
                {post.content}
              </p>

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
