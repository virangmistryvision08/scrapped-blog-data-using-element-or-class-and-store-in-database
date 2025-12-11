const axios = require("axios");
const cheerio = require("cheerio");
const ScrappedBlog = require("../model/blogModel");

const BASE_URL = process.env.BASE_URL;
const BLOG_URL = BASE_URL + "/blog/";


// SCRAPE ONE PAGE
async function getBlogsFromPage(pageUrl) {
  try {
    const { data } = await axios.get(pageUrl, {
      validateStatus: () => true,
    });

    // If page becomes 404 => stop pagination
    if (data.includes("Page not found")) {
      console.log("Scrapping Completed.");
      return [];
    }

    const $ = cheerio.load(data);
    const blogs = [];

    $("article.type-post").each((i, el) => {
      const dateText = $(el).find(".post-date").text().trim();
      const category = $(el).find(".post-category a").text().trim();
      const title = $(el).find(".entry-title a").text().trim();

      blogs.push({
        date: new Date(dateText),
        category,
        title,
      });
    });

    return blogs;

  } catch (err) {
    console.log("Error fetching page:", pageUrl);
    return [];
  }
}


// SCRAPING API
const scrapped_blog_data = async (req, res) => {
  try {
    let page = 1;
    let allBlogs = [];

    while (true) {
      const pageUrl = page === 1 ? BLOG_URL : `${BLOG_URL}page/${page}/`;

      console.log("Scraping:", pageUrl);

      const blogs = await getBlogsFromPage(pageUrl);

      if (blogs.length === 0) break;

      allBlogs = [...allBlogs, ...blogs];
      page++;
    }

    // Save to DB
    if (allBlogs.length > 0) {
      await ScrappedBlog.insertMany(allBlogs);
    }

    return res.status(200).json({
      message: "All blog pages scraped successfully!",
      total: allBlogs.length,
      blogs: allBlogs,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Scraping failed",
      error: error.message,
    });
  }
};

module.exports = { scrapped_blog_data };
