// updated from index.js to server.js

import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;
import cors from "cors";

//app.get("/api", (req, res) => {
//    res.json({})
//})



const db = new pg.Client({
    user: "postgres",
    host: "localhost",
    database: "BookstoreDB",
    password: "postgres",
    port: 5432,
});
// make sure you have the right info before running

db.connect();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(cors());


// I'm going to try fetching all data and displaying it in a table just so we can make sure we have the data

//db.query("SELECT * FROM books", (err, res) => {})


// getting books

app.get("/", (req, res) => {
    res.send("");
});

app.get("/books", async (req, res) => {
  const result = await db.query("SELECT * FROM books");
  const books = result.rows;
  res.json(books);
});

app.get("/authors", async (req, res) => {
  const result = await db.query("SELECT * FROM authors");
  const authors = result.rows;
  res.json(authors);
});

app.get("/reviews", async (req, res) => {
  const result = await db.query("SELECT * FROM reviews");
  const reviews = result.rows;
  res.json(reviews);
});

app.post("/reviews", async (req, res) => {
    const { book_id, review_value, username, review_text } = req.body;

    try {
        const result = await db.query(
            "INSERT INTO reviews (book_id, review_value, username, review_text) VALUES ($1, $2, $3, $4) RETURNING *",
            [book_id, review_value, username, review_text]
        );

        res.json(result.rows[0]);
    } catch (error) {
        console.log(error);
        res.status(500).send("Error submitting review.");
    }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});