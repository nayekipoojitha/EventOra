import { useState,useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import "./EventDetails.css";

function EventDetails(){
    const {id}=useParams();
    const [event, setEvent] = useState(null);
    const [tickets, setTickets] = useState(1);
    const navigate = useNavigate();
    useEffect(()=>{
        const getEvent = async ()=>{
            try{
                const response = await api.get(`/events/${id}`);
                setEvent(response.data.event||response.data);

            }catch(error){
                console.log(error);
            }
        };
    getEvent()},[id]);
    
    const handleBooking = async()=>{
        try{
            const response = await api.post("/bookings",{eventId:id,tickets:Number(tickets)});
            alert(response.data.message);
            navigate("/my-bookings");
        }catch(error){
            alert(error.response?.data?.message || "Booking failed");
        }
    }
    if(!event){
        return <p>Loading Event...</p>;
    }
    return (
    <div className="event-details-container">
        <div className="event-details-card">
            <h1>{event.title}</h1>
            <p>{event.description}</p>

            <div className="event-details-info">
                <p>Venue: {event.venue}</p>
                <p>Date: {new Date(event.date).toLocaleDateString()}</p>
                <p>Price: ₹{event.price}</p>
                <p>Available Seats: {event.availableSeats}</p>
            </div>

            <div className="ticket-section">
                <label>Number of Tickets</label>

                <input
                    type="number"
                    min="1"
                    max={event.availableSeats}
                    value={tickets}
                    onChange={(e) => setTickets(e.target.value)}
                />

                <p>Total Amount: ₹{event.price * tickets}</p>

                <button
                    onClick={handleBooking}
                    disabled={event.availableSeats === 0}
                >
                    Book Tickets
                </button>
            </div>
        </div>
    </div>
);
}
export default EventDetails;