import { Link } from "react-router-dom";
import "../assets/Home.css";
import bookstoreImage from "../assets/bookstore.jpg";
import BookOptions from "../assets/BookOptions.png";

function Home() {
    return(
        <main className="home">
            <section className="hero">
                <div className="hero-content">
                    <p className="hero-label">Welcome to Our Bookstore</p>

                    <h1>Find Your Next<br /> Favorite Story.</h1>

                    <p className="hero-description">Explore our collection of books, discover new authors, and find your next great read.</p>

                    <Link to="/Genres" className="shop-button">
                    Explore Our Book Collection
                    </Link>
                </div>

                <div className="hero-image">
                    <img
                        src={bookstoreImage}
                        alt="Bookstore Image"
                    />
                </div>
            </section>
            <section>
                <p className="hero-content">
                    <h1> You're entering a world where readers like you on the web decide on our book selection!</h1>
                </p>
                <img src={BookOptions} alt="Book Options" />
            </section>
        </main>
        
    );
}

export default Home;