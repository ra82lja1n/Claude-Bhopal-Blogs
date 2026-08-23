import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Camera,
  ImagePlus,
  LoaderCircle,
  MapPin,
  Send,
  X,
} from "lucide-react";

import api from "../api/axios";
import { getUser } from "../api/auth";

const categories = [
  "Hidden Places",
  "Food",
  "Travel",
  "Culture",
  "History",
  "Photography",
  "Events",
  "Local Stories",
];

const CreateBlog = () => {
  const navigate = useNavigate();
  const user = getUser();

  const [form, setForm] = useState({
    title: "",
    content: "",
    location: "",
    category: "Hidden Places",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5MB.");
      return;
    }

    setError("");

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImage(null);
    setPreview("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (!user) {
      navigate("/login");
      return;
    }

    if (!form.title.trim()) {
      setError("Please enter a title.");
      return;
    }

    if (!form.content.trim()) {
      setError("Please write your story.");
      return;
    }

    if (!form.location.trim()) {
      setError("Please enter a location.");
      return;
    }

    if (!image) {
      setError("Please select a cover image.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", form.title);
      formData.append("content", form.content);
      formData.append("location", form.location);
      formData.append("category", form.category);
      formData.append("coverImage", image);

      const response = await api.post(
        "/blogs",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const createdBlog = response.data.blog;

      navigate(`/blog/${createdBlog._id}`);
    } catch (error) {
      console.error("Blog creation failed:", error);

      setError(
        error.response?.data?.message ||
          "Unable to publish your story. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-5 py-10 md:px-8 md:py-16">

      {/* BACK */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-900"
      >
        <ArrowLeft size={17} />
        Back
      </button>

      {/* HEADER */}
      <div>
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-900 text-white">
          <Camera size={21} />
        </div>

        <h1 className="mt-5 text-4xl font-black tracking-tight md:text-5xl">
          Share your story
        </h1>

        <p className="mt-3 max-w-2xl text-stone-500">
          Tell Bhopal about a place, food spot, memory or experience
          that deserves to be discovered.
        </p>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="mt-10 space-y-8"
      >

        {/* ERROR */}
        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* TITLE */}
        <div>
          <label className="text-sm font-semibold">
            Story title
          </label>

          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Example: The hidden beauty of Bhopal"
            className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-5 py-4 text-lg outline-none transition focus:border-stone-900"
          />
        </div>

        {/* CATEGORY + LOCATION */}
        <div className="grid gap-6 md:grid-cols-2">

          {/* CATEGORY */}
          <div>
            <label className="text-sm font-semibold">
              Category
            </label>

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-5 py-4 outline-none focus:border-stone-900"
            >
              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* LOCATION */}
          <div>
            <label className="text-sm font-semibold">
              Location
            </label>

            <div className="relative mt-2">
              <MapPin
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
              />

              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Example: Upper Lake"
                className="w-full rounded-2xl border border-stone-300 bg-white py-4 pl-11 pr-5 outline-none focus:border-stone-900"
              />
            </div>
          </div>

        </div>

        {/* CONTENT */}
        <div>
          <label className="text-sm font-semibold">
            Your story
          </label>

          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            placeholder="Tell us about your experience..."
            rows={12}
            className="mt-2 w-full resize-y rounded-2xl border border-stone-300 bg-white px-5 py-4 leading-7 outline-none focus:border-stone-900"
          />

          <p className="mt-2 text-xs text-stone-400">
            Share your experience, tips, memories and anything
            that makes this place special.
          </p>
        </div>

        {/* IMAGE */}
        <div>
          <label className="text-sm font-semibold">
            Cover image
          </label>

          {!preview ? (
            <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-300 bg-white px-6 py-14 text-center transition hover:border-stone-500 hover:bg-stone-50">

              <ImagePlus
                size={38}
                className="text-stone-400"
              />

              <p className="mt-4 font-semibold">
                Upload a cover image
              </p>

              <p className="mt-1 text-sm text-stone-400">
                PNG, JPG or JPEG · Maximum 5MB
              </p>

              <input
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                onChange={handleImageChange}
                className="hidden"
              />

            </label>
          ) : (
            <div className="relative mt-2 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100">

              <img
                src={preview}
                alt="Cover preview"
                className="max-h-[500px] w-full object-cover"
              />

              <button
                type="button"
                onClick={removeImage}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
              >
                <X size={19} />
              </button>

            </div>
          )}
        </div>

        {/* SUBMIT */}
        <div className="flex flex-col-reverse gap-3 border-t border-stone-200 pt-8 sm:flex-row sm:justify-end">

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-full border border-stone-300 px-7 py-3.5 font-semibold hover:bg-stone-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-full bg-stone-900 px-7 py-3.5 font-semibold text-white hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle
                  size={18}
                  className="animate-spin"
                />
                Publishing...
              </>
            ) : (
              <>
                <Send size={17} />
                Publish Story
              </>
            )}
          </button>

        </div>

      </form>
    </div>
  );
};

export default CreateBlog;