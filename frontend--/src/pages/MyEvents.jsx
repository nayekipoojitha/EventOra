import { useState, useEffect } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "./MyEvents.css";
//this is for organizer to display his events
function MyEvents() {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        const getMyEvents = async () => {
            try {
                const response = await api.get("/events/my-events");
                setEvents(response.data.events);
            } catch (error) {
                console.log(error);
            }
        };

        getMyEvents();
    }, []);


    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this event?")) {
            return;
        }

        try {
            const response = await api.delete(`/events/${id}`);

            setEvents((prev) => prev.filter((ev) => ev._id !== id));

            alert(response.data.message);
        } catch (error) {
            alert(error.response?.data?.message || "Delete failed");
        }
    };
    return (
        <div className="my-events-container" >
            <h2>My Events</h2>

            {events.map((ev) => (
                <div className="my-event-card" key={ev._id}>
                    <h3>{ev.title}</h3>
                    <p>{ev.description}</p>
                    <p>Venue: {ev.venue}</p>
                    <p>Price: ₹{ev.price}</p>
                    <p>Available Seats: {ev.availableSeats}</p>
                   <div className="my-event-actions">
                        <Link to={`/event-bookings/${ev._id}`}>View Bookings</Link>
                        <Link to={`/edit-event/${ev._id}`}>Edit</Link>
                        <button onClick={() => handleDelete(ev._id)}>Delete</button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default MyEvents;