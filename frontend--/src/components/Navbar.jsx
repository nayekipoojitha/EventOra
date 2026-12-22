import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/";
    };

    return (
        <nav className="navbar">
            <Link to="/" className="nav-logo">EventOra</Link>
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/events">Events</Link>

                {user && (
                    <button className="logout-btn" onClick={handleLogout}>
                        Logout
                    </button>
                )}

                {!user && (
                    <>
                        <Link to="/login">Login</Link>
                        <Link className="signup-btn" to="/signup">Signup</Link>
                    </>
                )}

                {user?.role === "attendee" && (
                    <Link to="/my-bookings">My Bookings</Link>
                )}

                {user?.role === "organizer" && (
                    <>
                        <Link to="/my-events">My Events</Link>
                        <Link to="/create-event">Create Event</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;