import { useState, useEffect } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "./Events.css";

function Events() {
    const [event, setEvent] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const getEvents = async () => {
            try {
                const response = await api.get("/events");
                setEvent(response.data.events || response.data);
            } catch (error) {
                console.log(error);
            }
        };

        getEvents();
    }, []);

    const filteredEvents = event.filter((ev) =>
        ev.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="events-page">
            <h2>Available Events</h2>

            <input
                type="text"
                placeholder="Search events..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <div className="events-container">
                    {filteredEvents.map((event) => (
                        <div className="event-card" key={event._id}>
                            <h3>{event.title}</h3>
                            <p>{event.description}</p>
                            <p>Venue: {event.venue}</p>
                            <p>Price: ₹{event.price}</p>

                            <Link to={`/events/${event._id}`}>
                                View Details
                            </Link>
                        </div>
                    ))}
                </div>
        </div>
    );
}

export default Events;