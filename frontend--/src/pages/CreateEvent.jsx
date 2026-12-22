import { useState } from "react";
import api from "../services/api";
import "./CreateEvent.css";

function CreateEvent() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [date, setDate] = useState("");
    const [venue, setVenue] = useState("");
    const [price, setPrice] = useState("");
    const [totalSeats, setTotalSeats] = useState("");

    const handleCreate = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/events/create", {
                title,
                description,
                date,
                venue,
                price: Number(price),
                totalSeats: Number(totalSeats)
            });

            alert(response.data.message);
            setTitle("");
            setDescription("");
            setDate("");
            setVenue("");
            setPrice("");
            setTotalSeats("");
        } catch (error) {
            alert(error.response?.data?.message || "Event creation failed");
        }
    };

    return (
        <div className="create-event-container">
            <div className="create-event-card">
            <h2>Create Event</h2>
            <form className="create-event-form" onSubmit={handleCreate}>
                <input
                    placeholder="Event title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                />

                <input
                    placeholder="Venue"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Price"
                    min="0"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Total seats"
                    min="1"
                    value={totalSeats}
                    onChange={(e) => setTotalSeats(e.target.value)}
                    required
                />

                <button type="submit">Create Event</button>
            
            </form>
            </div>
        </div>
    );
}

export default CreateEvent;
