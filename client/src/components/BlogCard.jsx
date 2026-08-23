import { Link } from "react-router-dom";
import { MapPin, Heart } from "lucide-react";
import { useState } from "react";
import api from "../api/axios";

const BlogCard = ({ blog }) => {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(blog.likes?.length || 0);
  const [loading, setLoading] = useState(false);

  const handleLike = async (event) => {
    // Prevent clicking the heart from opening the blog
    event.preventDefault();
    event.stopPropagation();

    if (loading) return;

    try {
      setLoading(true);

      const response = await api.post(`/blogs/${blog._id}/like`);

      setLiked(response.data.liked);
      setLikesCount(response.data.likesCount);
    } catch (error) {
      console.error("Like failed:", error);

      alert(
        error.response?.data?.message ||
          "Unable to like this blog. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Link
      to={`/blog/${blog._id}`}
      className="group overflow-hidden rounded-2xl border border-stone-200 bg-white"
    >
      {/* IMAGE */}
      <div className="aspect-[4/3] overflow-hidden bg-stone-200">
        {blog.coverImage ? (
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-stone-400">
            No image
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-5">

        {/* CATEGORY + LIKE */}
        <div className="mb-3 flex items-center justify-between">

          <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium">
            {blog.category}
          </span>

          {/* LIKE BUTTON */}
          <button
            type="button"
            onClick={handleLike}
            disabled={loading}
            aria-label={liked ? "Unlike blog" : "Like blog"}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
              liked
                ? "bg-red-50 text-red-600"
                : "bg-stone-100 text-stone-500 hover:bg-red-50 hover:text-red-500"
            }`}
          >
            <Heart
              size={15}
              fill={liked ? "currentColor" : "none"}
              className={loading ? "animate-pulse" : ""}
            />

            {likesCount}
          </button>

        </div>

        {/* TITLE */}
        <h3 className="line-clamp-2 text-xl font-bold group-hover:text-stone-600">
          {blog.title}
        </h3>

        {/* LOCATION */}
        <div className="mt-4 flex items-center gap-1 text-sm text-stone-500">
          <MapPin size={15} />
          {blog.location}
        </div>

        {/* AUTHOR */}
        {blog.author && (
          <p className="mt-3 text-sm text-stone-400">
            By {blog.author.name}
          </p>
        )}

      </div>
    </Link>
  );
};

export default BlogCard;