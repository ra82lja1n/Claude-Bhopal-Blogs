import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  MapPin,
  LoaderCircle,
  CalendarDays,
} from "lucide-react";

import api from "../api/axios";

const BlogDetails = () => {
  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [likeLoading, setLikeLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);

        const response = await api.get(`/blogs/${id}`);

        const blogData = response.data.blog;

        setBlog(blogData);
        setLikesCount(blogData.likes?.length || 0);
      } catch (error) {
        console.error("Failed to fetch blog:", error);

        setError(
          error.response?.data?.message ||
            "Unable to load this blog."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const handleLike = async () => {
    if (likeLoading) return;

    try {
      setLikeLoading(true);

      const response = await api.post(`/blogs/${id}/like`);

      setLiked(response.data.liked);
      setLikesCount(response.data.likesCount);
    } catch (error) {
      console.error("Like failed:", error);

      alert(
        error.response?.data?.message ||
          "Unable to like this blog."
      );
    } finally {
      setLikeLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle
          size={36}
          className="animate-spin text-stone-500"
        />
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h1 className="text-3xl font-bold">
          Blog not found
        </h1>

        <p className="mt-3 text-stone-500">
          {error || "This story doesn't exist."}
        </p>

        <Link
          to="/explore"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 font-semibold text-white"
        >
          <ArrowLeft size={17} />
          Back to Explore
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-16">

      {/* BACK */}
      <Link
        to="/explore"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-900"
      >
        <ArrowLeft size={17} />
        Back to Explore
      </Link>

      {/* CATEGORY */}
      <div>
        <span className="rounded-full bg-stone-200 px-4 py-2 text-sm font-medium">
          {blog.category}
        </span>
      </div>

      {/* TITLE */}
      <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight tracking-tight md:text-6xl">
        {blog.title}
      </h1>

      {/* META */}
      <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-stone-500">

        {blog.author && (
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-stone-200 font-semibold text-stone-600">
              {blog.author.profileImage ? (
                <img
                  src={blog.author.profileImage}
                  alt={blog.author.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                blog.author.name?.charAt(0).toUpperCase()
              )}
            </div>

            <div>
              <p className="font-medium text-stone-900">
                {blog.author.name}
              </p>

              <p className="text-xs text-stone-400">
                Author
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-1.5">
          <MapPin size={16} />
          {blog.location}
        </div>

        <div className="flex items-center gap-1.5">
          <CalendarDays size={16} />

          {new Date(blog.createdAt).toLocaleDateString(
            "en-IN",
            {
              day: "numeric",
              month: "long",
              year: "numeric",
            }
          )}
        </div>

      </div>

      {/* COVER IMAGE */}
      {blog.coverImage && (
        <div className="mt-10 overflow-hidden rounded-[2rem] bg-stone-200">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="max-h-[650px] w-full object-cover"
          />
        </div>
      )}

      {/* CONTENT + SIDEBAR */}
      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_260px]">

        {/* STORY */}
        <div>
          <div className="whitespace-pre-wrap text-lg leading-8 text-stone-700">
            {blog.content}
          </div>
        </div>

        {/* SIDEBAR */}
        <aside>
          <div className="sticky top-24 rounded-2xl border border-stone-200 bg-white p-5">

            <p className="text-sm font-medium text-stone-400">
              Enjoyed this story?
            </p>

            <button
              type="button"
              onClick={handleLike}
              disabled={likeLoading}
              className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold ${
                liked
                  ? "bg-red-50 text-red-600"
                  : "bg-stone-900 text-white hover:bg-stone-700"
              }`}
            >
              <Heart
                size={19}
                fill={liked ? "currentColor" : "none"}
                className={
                  likeLoading ? "animate-pulse" : ""
                }
              />

              {liked ? "Liked" : "Like Story"}

              <span>
                ({likesCount})
              </span>
            </button>

          </div>
        </aside>

      </div>

    </article>
  );
};

export default BlogDetails;