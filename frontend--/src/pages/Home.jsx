import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    return (
        <div className="home-page">

            <section className="home-hero">
                <div className="hero-content">

                    <span className="hero-badge">
                        Welcome to EventOra
                    </span>

                    <h1>Discover Amazing Events</h1>

                    <p>
                        Explore exciting events, discover new experiences,
                        and book your tickets with EventOra.
                    </p>

                    <Link to="/events" className="explore-btn">
                        Explore Events
                    </Link>

                </div>
            </section>

            <section className="home-features">
                <h2>Why EventOra?</h2>

                <div className="feature-grid">

                    <div className="feature-card">
                        <span>🔍</span>
                        <h3>Discover Events</h3>
                        <p>Find exciting events happening around you.</p>
                    </div>

                    <div className="feature-card">
                        <span>🎟️</span>
                        <h3>Easy Booking</h3>
                        <p>Book your tickets in just a few clicks.</p>
                    </div>

                    <div className="feature-card">
                        <span>📅</span>
                        <h3>Manage Bookings</h3>
                        <p>View and manage all your bookings easily.</p>
                    </div>

                </div>
            </section>

        </div>
    );
}

export default Home;