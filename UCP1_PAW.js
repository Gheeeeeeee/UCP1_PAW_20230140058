require("dotenv").config();
const express = require("express");
const app = express();
const bookRoutes = require("./routes/bookRoutes");
const port = process.env.PORT || 3000;

const methodOverride = require('method-override');
app.use(methodOverride('_method'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

app.use("/books", bookRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).render("404");
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

