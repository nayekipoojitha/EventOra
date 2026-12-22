import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import MyBookings from "./pages/MyBookings";
import CreateEvent from "./pages/CreateEvent";
import MyEvents from "./pages/MyEvents";
import EditEvent from "./pages/EditEvent";
import EventBookings from "./pages/EventBookings";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/events" element={<Events />} />
                <Route path="/events/:id" element={<EventDetails />} />
                <Route path="/my-bookings" element={<MyBookings />} />
                <Route path="/create-event" element={<CreateEvent />} />
                <Route path="/my-events" element={<MyEvents />} />
                <Route path="/edit-event/:id" element={<EditEvent />} />
                <Route path="/event-bookings/:id" element={<EventBookings />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;