import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import "./EventBookings.css";

function EventBookings() {

    const { id } = useParams();
    const [bookings, setBookings] = useState([]);

    useEffect(() => {

        const fetchBookings = async () => {

            try {
                const res = await api.get(`/bookings/event/${id}`);

                setBookings(res.data.bookings);

            } catch (error) {
                console.log(error);
            }
        };

        fetchBookings();

    }, [id]);

    return (
        <div className="event-bookings-container" >
            <h2>Event Bookings</h2>

            {bookings.length === 0 ? (
                <p className="no-bookings" >No bookings found</p>
            ) : (
                bookings.map((booking) => (
                    <div className="event-booking-card"  key={booking._id}>

                        <h3>{booking.attendee?.name}</h3>

                        <p>Email: {booking.attendee?.email}</p>

                        <p>Tickets: {booking.tickets}</p>

                        <p>Amount: ₹{booking.totalAmount}</p>

                        <p>Status: {booking.status}</p>

                    </div>
                ))
            )}
        </div>
    );
}

export default EventBookings;