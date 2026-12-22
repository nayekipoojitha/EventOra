import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./EditEvent.css"
function EditEvent() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [date, setDate] = useState("");
    const [venue, setVenue] = useState("");
    const [price, setPrice] = useState("");

    useEffect(() => {
        const getEvent = async () => {
            try {
                const response = await api.get(`/events/${id}`);
                const ev = response.data.event || response.data;

                setTitle(ev.title);
                setDescription(ev.description);
                setDate(ev.date.slice(0, 10));
                setVenue(ev.venue);
                setPrice(ev.price);
            } catch (error) {
                console.log(error);
            }
        };

        getEvent();
    }, [id]);

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const response = await api.put(`/events/${id}`, {
                title,
                description,
                date,
                venue,
                price: Number(price)
            });

            alert(response.data.message);
            navigate("/my-events");
        } catch (error) {
            alert(error.response?.data?.message || "Update failed");
        }
    };

    return (
    <div className="edit-event-container">
        <div className="edit-event-card">
            <h2>Edit Event</h2>

            <form className="edit-event-form" onSubmit={handleUpdate}>
                <input value={title}
                    onChange={(e) => setTitle(e.target.value)} required />

                <textarea value={description}
                    onChange={(e) => setDescription(e.target.value)} required />

                <input type="date" value={date}
                    onChange={(e) => setDate(e.target.value)} required />

                <input value={venue}
                    onChange={(e) => setVenue(e.target.value)} required />

                <input type="number" min="0" value={price}
                    onChange={(e) => setPrice(e.target.value)} required />

                <button type="submit">Update Event</button>
            </form>
        </div>
    </div>
);
}

export default EditEvent;