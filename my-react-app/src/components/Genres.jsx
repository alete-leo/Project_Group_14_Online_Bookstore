import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../assets/Genres.css";

function Genres() {
    const [genres, setGenres] = useState([]);
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect (() => {
        fetch("http://localhost:3000/genres")
            .then((response) => response.json())
            .then((data) => {
                setGenres(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching genres:", error);
                setLoading(false);
            });

        fetch("http://localhost:3000/genres/all-books")
            .then((response) => response.json())
            .then((data) => {
                setBooks(data);
            })
            .catch((error) => {
                console.error("Error fetching all books:", error);
            });
    }, []);

    if (loading) {
        return <p>Loading genres..</p>;
    }

    return (
        <div className="genres-container">
            <h1>Explore Genres</h1>
            <p>Discover your next favorite read.</p>

            <div className="genres-grid">
                {genres.map((genre) => (
                    <div className="genre-card" key={genre.genre_id}>
                        <h2>{genre.genre_name}</h2>
                        <p>{genre.description}</p>

                        <Link to={`/genres/${genre.genre_id}`}>
                            Explore Books
                        </Link>
                    </div>
                ))}
            </div>

            <h1 className="all-books-heading">Explore All Books</h1>
            <div className="all-books-grid">
                {books.map((book) => (
                    <div className="all-book-card" key={book.book_id}>

                        {book.image_url && (
                            <img
                                src={book.image_url}
                                alt={book.title}
                                className="all-book-cover"
                            />
                        )}
                        <h2>{book.title}</h2>
                        <p>Author: {book.author}</p>
                        <p>${Number(book.price).toFixed(2)}</p>
                    </div>
                ))}
            </div>

        </div>
    );
}


export default Genres;