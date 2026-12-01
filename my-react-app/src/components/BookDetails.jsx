
import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import "../assets/BookDetails.css";

function BookDetails() {
    const { id } = useParams();
    const [book, setBook] = useState(null);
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
                    <p><strong>Author ID:</strong> {book.author_id}</p>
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
