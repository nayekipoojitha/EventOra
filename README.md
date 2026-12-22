# EventOra – Event Booking Platform

EventOra is a full-stack MERN application that allows organizers to create and manage events and attendees to discover and book tickets.

## Features

### Attendee
- Register and log in securely
- Browse and search events
- Book event tickets
- View and cancel bookings

### Organizer
- Create, edit and delete events
- Manage event details and seat availability
- View bookings for their events

### Authentication
- JWT-based authentication
- Password hashing using bcrypt
- Role-based authorization

## Tech Stack

**Frontend:** React.js, Vite, CSS, Axios

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

**Authentication:** JWT, bcrypt

## Project Structure

```text
EventOra/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend--/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/nayekipoojitha/EventOra.git
cd EventOra
```

### 2. Run the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder with your MongoDB URI, JWT secret and port.

```bash
npm run dev
```

### 3. Run the frontend

Open another terminal.

```bash
cd frontend--
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/events | Get all events |
| POST | /api/events | Create event |
| POST | /api/bookings | Book tickets |
| GET | /api/bookings/my-bookings | View bookings |

## Author

N. Poojitha

B.Tech Computer Science and Engineering
