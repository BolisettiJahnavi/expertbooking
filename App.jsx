import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import ExpertList   from './pages/ExpertList';
import ExpertDetail from './pages/ExpertDetail';
import BookingForm  from './pages/BookingForm';
import MyBookings   from './pages/MyBookings';

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">⚡ ExpertBook</NavLink>
      <div className="navbar-links">
        <NavLink to="/" end>Experts</NavLink>
        <NavLink to="/my-bookings">My Bookings</NavLink>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"                 element={<ExpertList />}   />
        <Route path="/experts/:id"      element={<ExpertDetail />} />
        <Route path="/experts/:id/book" element={<BookingForm />}  />
        <Route path="/my-bookings"      element={<MyBookings />}   />
      </Routes>
    </BrowserRouter>
  );
}