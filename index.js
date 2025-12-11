require("dotenv").config();
require("./config/dbConnect");
const express = require("express");
const { scrapped_blog_data } = require("./controller/blogScrappingController");
const app = express();
const port = +process.env.PORT;

app.get("/scrap-blog-data", scrapped_blog_data);

app.listen(port, () => {
  console.log("Server Started at PORT -", port);
});
