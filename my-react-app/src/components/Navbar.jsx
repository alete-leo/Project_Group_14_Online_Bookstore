import { use, useState } from "react";
import { Link } from "react-router-dom";
import "../assets/Navbar.css";

function Navbar() {
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [showResults, setShowResults] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();

        if (!searchTerm.trim()) {
            setSearchResults([]);
            setShowResults(false);
            return;
        }

        try {
            const response = await fetch(
                "http://localhost:3000/genres/all-books"
            );

            const books = await response.json();

            const filteredBooks = books.filter((book) =>
                book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                book.author.toLowerCase().includes(searchTerm.toLowerCase())
            );

            setSearchResults(filteredBooks);
            setShowResults(true);
        } catch (error) {
            console.error("Error searching books:", error);
        }
    };

    return (
        <nav className="navbar">
            <div className="logo">The Web's Picks Bookstore</div>

            <div className="search-container">
                <form className="search-bar" onSubmit={handleSearch}>
                    <input 
                        type="text" 
                        placeholder="Search Book by title or author..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button type="submit">Search</button>
                </form>

                {showResults && (
                    <div className="search-results">
                        {searchResults.length > 0 ? (
                            searchResults.map((book) => (
                                <div
                                    key= {book.book_id}
                                    className="search-result-item"
                                >
                                    <strong>{book.title}</strong>
                                    <p>{book.author}</p>
                                    <span>${Number(book.price).toFixed(2)}</span>
                                </div>
                            ))
                        ) : (
                            <p>No books found.</p>
                        )}
                    </div>
                )}
            </div>
                
            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/books">Books</Link></li>
                <li><Link to="/genres">Genres</Link></li>
                <li><Link to="/signin">Sign In</Link></li>
                <li><Link to="/cart">Cart</Link></li>
            </ul>
        </nav>
    );
}

export default Navbar;