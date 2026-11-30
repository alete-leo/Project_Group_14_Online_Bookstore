import { Link } from "react-router";
import "../assets/Home.css";

function Home() {
    return(
        <main className="home">
            <section className="hero">
                <div className="hero-content">
                    <p className="hero-label">Welcome to Our Bookstore</p>

                    <h1>Find Your Next<br /> Favorite Story.</h1>

                    <p className="hero-description">Explore our collection of books, discover new authors, and find your next great read.</p>

                    <Link to="/books" className="shop-button">
                    Explore Our Book Collection
                    </Link>
                </div>
            </section>
        </main>
        
    );
}

export default Home;