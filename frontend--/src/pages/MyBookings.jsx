import { useState, useEffect } from "react";
import api from "../services/api";
import "./MyBookings.css";
function MyBookings() {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        const getBookings = async () => {
            try {
                const response = await api.get("/bookings/my-bookings");
                console.log("My bookings response:", response.data);
                setBookings(response.data.bookings);
            } catch (error) {
                console.log(error);
            }
        };

        getBookings();
    }, []);
    
    const handleCancel = async (id) => {
        try {
            const response = await api.put(`/bookings/${id}/cancel`);

            alert(response.data.message);

            setBookings((prev) =>
                prev.map((booking) =>
                    booking._id === id? { ...booking, status: "cancelled" }: booking
                )
            );
        } catch (error) {
            alert(error.response?.data?.message || "Cancellation failed");
        }
    };
    return (
        <div className="bookings-page">
            <h2>My Bookings</h2>
            <div className="bookings-container">
            {bookings.map((booking) => (
                <div className="booking-card" key={booking._id}>
                    <h3>{booking.event?.title || "Event unavailable"}</h3>
                    <p>Tickets: {booking.tickets}</p>
                    <p>Total Amount: ₹{booking.totalAmount}</p>
                    <p className={`booking-status ${booking.status}`}>Status: {booking.status}</p>

                    {booking.status === "confirmed" && (
                        <button onClick={() => handleCancel(booking._id)}>
                            Cancel Booking
                        </button>
                    )}
                </div>
            ))}
            </div>

        </div>
    );
}

export default MyBookings;