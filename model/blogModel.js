const mongoose = require("mongoose");

const scrappingBlogSchema = new mongoose.Schema(
  {
    date: { type: Date },
    category: { type: String },
    title: { type: String },
  },
  { timestamps: true }
);

const ScrappedBlog = mongoose.model("ScrappedBlog", scrappingBlogSchema);

module.exports = ScrappedBlog