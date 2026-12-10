
import React, { useState, useEffect } from "react";
import "../assets/General.css";
import { Link } from "react-router-dom";
function BookList() {

  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/books")
      .then(response => response.json())
      .then(data => {
        const sortedBooks = data.sort((a, b) =>
          a.title.localeCompare(b.title)
        );
        setBooks(data);
      })
      .catch(error => {
                console.log("Error fetching books:", error);
            });
  }, []);
  const divisions = [
    { name: "A - F", start: "A", end: "F" },
    { name: "G - L", start: "G", end: "L" },
    { name: "M - R", start: "M", end: "R" },
    { name: "S - Z", start: "S", end: "Z" }
  ];

  return (
        <div className="book-page">
            <h1 className="book-page-title">Book Catalog</h1>

            <div className="book-sections">
                {divisions.map(division => {
                    const sectionBooks = books.filter(book => {
                        const firstLetter = book.title
                            .trim()
                            .charAt(0)
                            .toUpperCase();
                            // working on sorting alphabetically by first letter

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
                                        <Link to={`/books/${book.id}`} className="book-link" key={book.id}>
                                        <div className="book-card" key={book.id}>
                                            <h3>{book.title}</h3>
                                            <p>Book ID: {book.id}</p>
                                            <p>Author ID: {book.author_id}</p>
                                            <img src={book.image_url} alt={book.title} className="book-cover" />
                                            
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
