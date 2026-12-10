// updated from index.js to server.js

import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import bcrypt from "bcrypt";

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

const genresDB = new pg.Client({
  user: "postgres", 
  host: "localhost",
  database: "BookstoreGenres",
  password: "postgres",
  port: 5432,
});

db.connect()
  .then(() => console.log("Connected to BookstoreDB..."))
  .catch(err => console.error("BookstoreDB error:", err));

genresDB.connect()
  .then(() => console.log("Connected to BookstoreGenres.."))
  .catch(err => console.error("BookstoreGenres error:", err));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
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

// Register a new user
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    if (!name || !email || !password) {
      return res.status(400).json({
        error: "Please fill in all required fields."
      });
    }

    // Check if email already exists
    const existinguser = await db.query(
      "SELECT user_id FROM users WHERE email = $1",
      [email] 
    );

    if (existinguser.rows.length > 0) {
      return res.status(409).json({
        error: "An account with this email already exists."
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user into database
    const result = await db.query(
      `INSERT INTO users (name, email, password_hash)
      VALUES ($1, $2, $3)
      RETURNING user_id, name, email`,
      [name.trim(), email.trim().toLowerCase(), hashedPassword]
    );

    res.status(201).json({
      message: "Account created successfully!",
      user: result.rows[0]
    });

  } catch (error) {
    console.error("Registration error:", error);

    res.status(500).json({
      error: "Unable to create account."
    });
  }
});

// Login existing user
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({
        error: "Please enter your email and password."
      });
    }

    // Find user by email
    const result = await db.query(
      "SELECT * FROM users WHERE email = $1",
      [email.trim().toLowerCase()]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        error: "Invalid email or password."
      });
    }

    const user = result.rows[0];

    // Compare entered password with stored hash
    const passwordMatch = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatch) {
      return res.status(401).json({
        error: "invalid email or password."
      });
    }

    // Successful login
    res.json({
      message: "Login successful!",
      user: {
        user_id: user.user_id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Login error:", error);
    
    res.status(500).json({
      error: "Unable to log in."
    });
  }
});


// Get all genres
app.get("/genres", async (req, res) => {
  try {
    const result = await genresDB.query(
      "SELECT * FROM genres ORDER BY genre_name"
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Error fetching genres"
    });
  }
});

app.get("/genres/all-books", async (req, res) => {
  try {
    const result = await genresDB.query(
      "SELECT * FROM books ORDER BY title"
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Error fetching all genre books"
    });
  }
});

app.get("/genres/:id/books", async (req, res) => {
  const genreId = req.params.id;

  try {
    const result = await genresDB.query(
      "SELECT * FROM books WHERE genre_id = $1",
      [genreId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Error fetching books by genre"
    });
  }
});

app.listen(port, () => {
console.log(`Server running on http://localhost:${port}`);
});