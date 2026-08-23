import { useEffect, useState } from "react";
import { Search, LoaderCircle } from "lucide-react";
import { useSearchParams } from "react-router-dom";

import api from "../api/axios";
import BlogCard from "../components/BlogCard";

const categories = [
  "All",
  "Hidden Places",
  "Food",
  "Travel",
  "Culture",
  "History",
  "Photography",
  "Events",
  "Local Stories",
];

const Explore = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "All";

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);

        const response = await api.get("/blogs");

        setBlogs(response.data.blogs || []);
      } catch (error) {
        console.error("Failed to fetch blogs:", error);

        setError("Unable to load stories. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const filteredBlogs =
    selectedCategory === "All"
      ? blogs
      : blogs.filter(
          (blog) => blog.category === selectedCategory
        );

  const handleCategory = (category) => {
    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({
        category,
      });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-stone-400">
            Discover
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight md:text-6xl">
            Explore Bhopal
          </h1>

          <p className="mt-4 max-w-xl text-stone-500">
            Stories, places and experiences shared by the Bhopal
            community.
          </p>
        </div>

        {/* SEARCH UI */}
        <div className="flex items-center gap-3 rounded-full border border-stone-300 bg-white px-5 py-3">
          <Search size={18} className="text-stone-400" />

          <input
            type="text"
            placeholder="Search stories..."
            className="w-48 bg-transparent text-sm outline-none md:w-64"
          />
        </div>

      </div>

      {/* CATEGORIES */}
      <div className="mt-10 flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategory(category)}
            className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium ${
              selectedCategory === category
                ? "bg-stone-900 text-white"
                : "border border-stone-300 bg-white hover:bg-stone-100"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      <div className="mt-12">

        {loading && (
          <div className="flex justify-center py-20">
            <LoaderCircle
              size={32}
              className="animate-spin text-stone-500"
            />
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-600">
            {error}
          </div>
        )}

        {!loading && !error && filteredBlogs.length === 0 && (
          <div className="rounded-2xl border border-stone-200 bg-white p-16 text-center">
            <h2 className="text-2xl font-bold">
              No stories yet
            </h2>

            <p className="mt-2 text-stone-500">
              Be the first person to share a Bhopal story.
            </p>
          </div>
        )}

        {!loading && !error && filteredBlogs.length > 0 && (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-stone-500">
                {filteredBlogs.length}{" "}
                {filteredBlogs.length === 1
                  ? "story"
                  : "stories"}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBlogs.map((blog) => (
                <BlogCard
                  key={blog._id}
                  blog={blog}
                />
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default Explore;