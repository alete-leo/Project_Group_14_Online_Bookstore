

import React, { useState, useEffect } from "react";
import "../assets/General.css";
import { Link } from "react-router-dom";

function BookList() {
  const [books, setBooks] = useState([]);
  const [sortOption, setSortOption] = useState("alphabetical");

  useEffect(() => {
    fetch("http://localhost:3000/books")
      .then(response => response.json())
      .then(data => {
        setBooks(data);
      })
      .catch(error => {
        console.log("Error fetching books:", error);
      });
  }, []);

  const sortedBooks = [...books].sort((a, b) => {
    if (sortOption === "oldest") {
      if (!a.publication_date) return 1;
      if (!b.publication_date) return -1;
      return new Date(a.publication_date) - new Date(b.publication_date);
    }

    if (sortOption === "newest") {
      if (!a.publication_date) return 1;
      if (!b.publication_date) return -1;
      return new Date(b.publication_date) - new Date(a.publication_date);
    }

    return a.title.localeCompare(b.title);
  });

  const divisions = [
    { name: "A - F", start: "A", end: "F" },
    { name: "G - L", start: "G", end: "L" },
    { name: "M - R", start: "M", end: "R" },
    { name: "S - Z", start: "S", end: "Z" }
  ];

  return (
    <div className="book-page">
      <h1 className="book-page-title">Book Catalog</h1>

      <div className="book-sort">
        <label htmlFor="sort-books">Sort books by: </label>

        <select
          id="sort-books"
          value={sortOption}
          onChange={e => setSortOption(e.target.value)}
        >
          <option value="alphabetical">Alphabetical (A-Z)</option>
          <option value="oldest">Publication Date (Oldest First)</option>
          <option value="newest">Publication Date (Newest First)</option>
        </select>
      </div>

      <div className="book-sections">
        {divisions.map(division => {
          const sectionBooks = sortedBooks.filter(book => {
            const firstLetter = book.title
              .trim()
              .charAt(0)
              .toUpperCase();

            return (
              firstLetter >= division.start &&
              firstLetter <= division.end
            );
          });

          return (
            <div className="book-section" key={division.name}>
              <h2>{division.name}</h2>

              <div className="book-scroll-container">
                {sectionBooks.length === 0 ? (
                  <p className="empty-section">
                    No books in this section.
                  </p>
                ) : (
                  sectionBooks.map(book => (
                    <Link
                      to={`/books/${book.id}`}
                      className="book-link"
                      key={book.id}
                    >
                      <div className="book-card">
                        <h3>{book.title}</h3>
                        <p>Book ID: {book.id}</p>
                        <p>Author ID: {book.author_id}</p>
                        <p>
                          Publication Date:{" "}
                          {book.publication_date
                            ? new Date(book.publication_date).toLocaleDateString()
                            : "Not available"}
                        </p>
                        <img
                          src={book.image_url}
                          alt={book.title}
                          className="book-cover"
                        />
                      </div>
                    </Link>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BookList;
