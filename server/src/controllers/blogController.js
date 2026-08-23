const Blog = require("../models/Blog");
const cloudinary = require("../config/cloudinary");

// CREATE BLOG
const createBlog = async (req, res) => {
  try {
    const {
      title,
      content,
      location,
      category,
    } = req.body;

    if (!title || !content || !location || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, content, location and category are required",
      });
    }

    let coverImage = "";

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: "bhopal-blogs",
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result);
            }
          }
        );

        uploadStream.end(req.file.buffer);
      });

      coverImage = result.secure_url;
    }

    const blog = await Blog.create({
      title,
      content,
      coverImage,
      location,
      category,
      author: req.user.userId,
    });

    const populatedBlog = await blog.populate(
      "author",
      "name email profileImage"
    );

    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      blog: populatedBlog,
    });
  } catch (error) {
    console.error("Create blog error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// GET ALL BLOGS
const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "name email profileImage")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: blogs.length,
      blogs,
    });
  } catch (error) {
    console.error("Get blogs error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// GET SINGLE BLOG
const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate(
      "author",
      "name email profileImage"
    );

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    console.error("Get blog error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// UPDATE BLOG
const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    // Only author can update
    if (blog.author.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own blog",
      });
    }

    const {
      title,
      content,
      coverImage,
      location,
      category,
    } = req.body;

    blog.title = title ?? blog.title;
    blog.content = content ?? blog.content;
    blog.coverImage = coverImage ?? blog.coverImage;
    blog.location = location ?? blog.location;
    blog.category = category ?? blog.category;

    await blog.save();

    const updatedBlog = await blog.populate(
      "author",
      "name email profileImage"
    );

    res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      blog: updatedBlog,
    });
  } catch (error) {
    console.error("Update blog error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// DELETE BLOG
const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    // Only author can delete
    if (blog.author.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own blog",
      });
    }

    await blog.deleteOne();

    res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    console.error("Delete blog error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

const toggleLike = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    const userId = req.user.userId;

    const alreadyLiked = blog.likes.some(
      (id) => id.toString() === userId
    );

    if (alreadyLiked) {
      blog.likes = blog.likes.filter(
        (id) => id.toString() !== userId
      );
    } else {
      blog.likes.push(userId);
    }

    await blog.save();

    res.status(200).json({
      success: true,
      liked: !alreadyLiked,
      likesCount: blog.likes.length,
      message: alreadyLiked
        ? "Blog unliked"
        : "Blog liked",
    });
  } catch (error) {
    console.error("Like error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  toggleLike,
};