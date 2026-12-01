
import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import "../assets/General.css";

function BookDetails() {
    const { id } = useParams();
    const [book, setBook] = useState(null);
    const [author, setAuthor] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:3000/books")
            .then(response => response.json())
            .then(data => {
                const selectedBook = data.find(
                    book => book.id.toString() === id
                );

                setBook(selectedBook);
                setLoading(false);
            })
            .catch(error => {
                console.log("Error fetching book:", error);
                setLoading(false);
            });
    }, [id]);

    useEffect(() => {
        if (book) {
            fetch("http://localhost:3000/authors")
                .then(response => response.json())
                .then(data => {
                    const selectedAuthor = data.find(
                        author => author.id.toString() ===
                            book.author_id.toString()
                    );

                    setAuthor(selectedAuthor);
                })
                .catch(error => {
                    console.log("Error fetching author:", error);
                });
        }
    }, [book]);

    if (loading) {
        return <p>Loading book information...</p>;
    }

    if (!book) {
        return (
            <div className="book-details">
                <h1>Book Not Found</h1>
                <Link to="/books">Return to Book Collection</Link>
            </div>
        );
    }

    return (
        <div className="book-details">
            <Link to="/books" className="back-to-books">
                &larr; Back to Books
            </Link>

            <div className="book-details-card">
                <h1>{book.title}</h1>

                <div className="book-information">
                    <p><strong>Book ID:</strong> {book.id}</p>
                    <p><strong>Author:</strong> {" "} {author && (<Link to={`/authors/${author.id}`} className="author-name-link"> {author.username} </Link> )} </p>
                </div>

                <h2>About This Book</h2>
                <p>
                    {book.descr || "No description available for this book."}
                </p>
            </div>
        </div>
    );
}

export default BookDetails;
