import { Link } from "react-router";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">Bookstore</div>

            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/books">Books</Link></li>
                <li><Link to="/genres">Genres</Link></li>
                <li><Link to="/signin">Sign In</Link></li>
                <li><Link to="/cart">Shopping Cart</Link></li>
            </ul>
        </nav>
    );
}

export default Navbar;