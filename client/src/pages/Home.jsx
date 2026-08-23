import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";
import BlogCard from "../components/BlogCard";

import {
  ArrowRight,
  MapPin,
  Camera,
  Compass,
  BookOpen,
  LoaderCircle,
} from "lucide-react";

const categories = [
  "Hidden Places",
  "Food",
  "Travel",
  "Culture",
  "History",
  "Photography",
];

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await api.get("/blogs");

        setBlogs(response.data.blogs?.slice(0, 3) || []);
      } catch (error) {
        console.error("Failed to fetch blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div>
      {/* ================= HERO ================= */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-8 md:pb-24 md:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* HERO TEXT */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-stone-200 px-4 py-2 text-sm">
              <MapPin size={15} />
              Bhopal, Madhya Pradesh
            </div>

            <h1 className="max-w-2xl text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
              Discover the
              <span className="block text-stone-500">
                real Bhopal.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-stone-600">
              Stories, hidden places, local food and unforgettable
              experiences — shared by the people who know Bhopal best.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/explore"
                className="flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3.5 font-semibold text-white hover:bg-stone-700"
              >
                Explore Stories
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/create"
                className="flex items-center gap-2 rounded-full border border-stone-300 px-6 py-3.5 font-semibold hover:bg-stone-100"
              >
                <Camera size={18} />
                Share Your Story
              </Link>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-stone-200">
              <img
                src="https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?auto=format&fit=crop&w=1000&q=85"
                alt="Bhopal"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute bottom-6 left-6 rounded-2xl bg-white/95 p-5 shadow-xl backdrop-blur">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Compass size={17} />
                Explore locally
              </div>

              <p className="mt-1 text-xs text-stone-500">
                Find places tourists miss.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:px-8 lg:grid-cols-3">

          <div>
            <BookOpen size={30} />

            <h2 className="mt-4 text-2xl font-bold">
              Local stories
            </h2>

            <p className="mt-3 text-stone-500">
              Discover Bhopal from the perspective of the people who
              actually live here.
            </p>
          </div>

          <div>
            <MapPin size={30} />

            <h2 className="mt-4 text-2xl font-bold">
              Hidden places
            </h2>

            <p className="mt-3 text-stone-500">
              Find peaceful spots, local favourites and places most
              visitors never discover.
            </p>
          </div>

          <div>
            <Camera size={30} />

            <h2 className="mt-4 text-2xl font-bold">
              Your perspective
            </h2>

            <p className="mt-3 text-stone-500">
              Share your photographs, memories and experiences with
              the Bhopal community.
            </p>
          </div>

        </div>
      </section>

      {/* ================= LATEST BLOGS ================= */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">

        <div className="flex items-end justify-between">

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-stone-400">
              Community Stories
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Latest from Bhopal
            </h2>

            <p className="mt-2 text-stone-500">
              Stories shared by the Bhopal community.
            </p>
          </div>

          <Link
            to="/explore"
            className="hidden items-center gap-2 text-sm font-semibold hover:text-stone-500 md:flex"
          >
            View all
            <ArrowRight size={16} />
          </Link>

        </div>

        {/* LOADING */}
        {loading && (
          <div className="flex justify-center py-16">
            <LoaderCircle
              size={32}
              className="animate-spin text-stone-500"
            />
          </div>
        )}

        {/* BLOGS */}
        {!loading && blogs.length > 0 && (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {blogs.map((blog) => (
              <BlogCard
                key={blog._id}
                blog={blog}
              />
            ))}
          </div>
        )}

        {/* NO BLOGS */}
        {!loading && blogs.length === 0 && (
          <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-12 text-center">
            <BookOpen
              size={35}
              className="mx-auto text-stone-400"
            />

            <h3 className="mt-4 text-xl font-bold">
              No stories yet
            </h3>

            <p className="mt-2 text-stone-500">
              Be the first person to share a story about Bhopal.
            </p>

            <Link
              to="/create"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 font-semibold text-white"
            >
              Write a Story
              <ArrowRight size={17} />
            </Link>
          </div>
        )}

      </section>

      {/* ================= CATEGORIES ================= */}
      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">

          <p className="text-sm font-semibold uppercase tracking-widest text-stone-400">
            Explore
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            Bhopal through different lenses
          </h2>

          <p className="mt-3 max-w-xl text-stone-500">
            Choose a category and discover stories from different
            corners of the city.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/explore?category=${encodeURIComponent(category)}`}
                className="rounded-full border border-stone-300 px-5 py-3 text-sm font-medium hover:bg-stone-900 hover:text-white"
              >
                {category}
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">

        <div className="rounded-[2rem] bg-stone-900 px-8 py-14 text-center text-white md:px-16">

          <h2 className="text-4xl font-bold tracking-tight">
            You know a side of Bhopal
            <br />
            others don't.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-stone-300">
            Share your favourite place, food spot, memory or hidden
            gem with the Bhopal community.
          </p>

          <Link
            to="/create"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-stone-900 hover:bg-stone-200"
          >
            Write a Story
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>
    </div>
  );
};

export default Home;