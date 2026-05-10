 Real-Time Expert Session Booking System

A full-stack real-time expert booking platform built using React, Node.js, Express, MongoDB, and Socket.io. Users can browse experts, search and filter by category, view real-time available slots, book sessions, and track booking status. The system prevents double booking using backend validation and supports live slot updates through Socket.io.

 Features

* Expert listing with search, filter, and pagination
* Expert detail page with real-time slot updates
* Secure booking system with validation
* Prevents double booking and race conditions
* My Bookings page with booking status tracking
* RESTful APIs using Express.js
* MongoDB database integration
* Real-time communication using Socket.io
* Proper loading, error handling, and environment configuration

Tech Stack

Frontend

* React.js
* React Router
* Axios

 Backend

* Node.js
* Express.js
* MongoDB + Mongoose
* Socket.io

 APIs Implemented

* GET /experts
* GET /experts/:id
* POST /bookings
* PATCH /bookings/:id/status
* GET /bookings?email=

 Setup Instructions

Frontend

```bash
cd frontend
npm install
npm start
```

Backend

```bash
cd backend
npm install
npm run dev
```
Environment Variables

Create a `.env` file in the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:3000
```
Project Highlights

* Real-time slot synchronization
* Clean folder structure
* REST API architecture
* Responsive UI
* Scalable backend design
<img width="1348" height="564" alt="image" src="https://github.com/user-attachments/assets/0a564870-2214-4ff4-a486-453c269272ff" />

