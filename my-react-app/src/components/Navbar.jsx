import { Link } from "react-router-dom";
import "../assets/Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">The Web's Picks Bookstore</div>

            <form className="search-bar">
                <input type="text" placeholder="Search Book by Title, Author, Keyword, ISBN" />
                <button type="submit">Search</button>
            </form>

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