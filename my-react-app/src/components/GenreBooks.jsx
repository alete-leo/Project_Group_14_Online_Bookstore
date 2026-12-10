import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../assets/GenreBooks.css";

function GenreBooks() {
    const { id } = useParams();

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:3000/genres/${id}/books`)
            .then((response) => response.json())
            .then((data) => {
                setBooks(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching books:", error);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <p>Loading books...</p>;
    }

    return (
        <div className="genre-books-container">
            <h1>Books in this Genre</h1>

            <Link to="/genres" className="back-to-genres">← Back to Genres</Link>

            <div className="books-grid">
                {books.length > 0 ? (
                    books.map((book) => (
                        <div key={book.book_id} className="book-card">

                            {book.image_url && (
                                <img
                                    src={book.image_url}
                                    alt={book.title}
                                    className="book-cover"
                                />
                            )}

                            <h2>{book.title}</h2>
                            <p>Author: {book.author}</p>
                            <p>{book.description}</p>
                            <p>${book.price}</p>
                        </div>
                    ))                  
                ) : (
                    <p>No books found in this genre.</p>
                )}
            </div>
        </div>
    );
}


export default GenreBooks;