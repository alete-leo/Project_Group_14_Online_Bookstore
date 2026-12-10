
import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import "../assets/General.css";

function AuthorDetails() {
    const { id } = useParams();

    const [author, setAuthor] = useState(null);
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetch("http://localhost:3000/authors").then(response => response.json()),
            fetch("http://localhost:3000/books").then(response => response.json())
        ])
            .then(([authorsData, booksData]) => {
                const selectedAuthor = authorsData.find(
                    author => author.id.toString() === id
                );

                const authorBooks = booksData.filter(
                    book => book.author_id.toString() === id
                );

                setAuthor(selectedAuthor);
                setBooks(authorBooks);
                setLoading(false);
            })
            .catch(error => {
                console.log("Error fetching author information:", error);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <p>Loading author information...</p>;
    }

    if (!author) {
        return (
            <div className="author-details">
                <h1>Author Not Found</h1>
                <Link to="/books">Return to Book Collection</Link>
            </div>
        );
    }

    return (
        <div className="author-details">
            <Link to="/books" className="back-to-books">
                &larr; Back to Books
            </Link>

            <div className="author-details-card">
                <h1>{author.username}</h1>

                <h2>Published Books</h2>

                <div className="author-books-container">
                    {books.length === 0 ? (
                        <p className="empty-author-books">
                            This author has no published books yet.
                        </p>
                    ) : (
                        books.map(book => (
                            <Link
                                to={`/books/${book.id}`}
                                className="author-book-link"
                                key={book.id}
                            >
                                <div className="author-book-card">
                                    <h3>{book.title}</h3>
                                    <p>Book ID: {book.id}</p>
                                    <p className="view-book">
                                        Click to view book details
                                    </p>
                                </div>
                            </Link>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default AuthorDetails;
