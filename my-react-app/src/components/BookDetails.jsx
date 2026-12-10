
import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import "../assets/General.css";

function BookDetails() {
    const { id } = useParams();
    const [book, setBook] = useState(null);
    const [author, setAuthor] = useState(null);
    const [loading, setLoading] = useState(true);

    const [reviews, setReviews] = useState([]);
    const [username, setUsername] = useState("");
    const [rating, setRating] = useState("10");
    const [reviewText, setReviewText] = useState("");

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

    // Get reviews for this book
    useEffect(() => {
        fetch("http://localhost:3000/reviews")
            .then(response => response.json())
            .then(data => {
                setReviews(data.filter(
                    review => review.book_id.toString() === id
                ));
            })
            .catch(error => {
                console.log("Error fetching reviews:", error);
            });
    }, [id]);

    // Calculate average rating
    const averageRating = reviews.length > 0
        ? (reviews.reduce((total, review) =>
            total + Number(review.review_value), 0) / reviews.length).toFixed(1)
        : "No ratings yet";

    // Submit a review
    function submitReview(event) {
        event.preventDefault();

        fetch("http://localhost:3000/reviews", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({
                book_id: id,
                review_value: rating,
                username: username,
                review_text: reviewText
            })
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Error submitting review.");
                }
                return response.json();
            })
            .then(newReview => {
                setReviews([...reviews, newReview]);
                setUsername("");
                setRating("10");
                setReviewText("");
            })
            .catch(error => {
                console.log(error);
                alert("Unable to submit review.");
            });
    }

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
                    <p>
                        <strong>Author:</strong>{" "}
                        {author && (
                            <Link to={`/authors/${author.id}`} className="author-name-link">
                                {author.username}
                            </Link>
                        )}
                    </p>
                </div>

                <h2>About This Book</h2>
                <p>
                    {book.descr || "No description available for this book."}
                </p>

                <h2>Reviews</h2>
                <p>
                    <strong>Average Rating:</strong> {averageRating}
                    {reviews.length > 0 ? " / 10" : ""}
                </p>

                <h3>Write a Review</h3>

                <form onSubmit={submitReview} className="review-form">
                    <label>Username:</label>
                    <input
                        type="text"
                        value={username}
                        onChange={event => setUsername(event.target.value)}
                        required
                    />

                    <label>Rating:</label>
                    <div>
                        <input type="number" min="1" max="10" value={rating} onChange={event => setRating(event.target.value)} required />
                        {" / 10"}
                    </div>

                    <label>Review:</label>
                    <textarea value={reviewText} onChange={event => setReviewText(event.target.value)} required />

                    <button type="submit">Submit Review</button>
                </form>

                <h3>Previous Reviews</h3>

                {reviews.length === 0 ? (
                    <p>No reviews have been submitted yet.</p>
                ) : (
                    reviews.map(review => (
                        <div className="review-card" key={review.id}>
                            <p><strong>{review.username}</strong></p>
                            <p>Rating: {review.review_value} / 10</p>
                            <p>{review.review_text}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default BookDetails;
