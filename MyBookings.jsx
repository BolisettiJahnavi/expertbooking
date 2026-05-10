import React, { useState } from 'react';
import BookingCard from '../components/BookingCard';
import { fetchBookingsByEmail } from '../services/api';

export default function MyBookings() {
  const [email, setEmail]       = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) { setError('Please enter a valid email'); return; }
    setLoading(true); setError(''); setSearched(true);
    try {
      const { data } = await fetchBookingsByEmail(email);
      setBookings(data.bookings);
    } catch (err) { setError(err.response?.data?.error || 'Failed to fetch bookings'); }
    finally { setLoading(false); }
  };

  return (
    <div className="container" style={{ maxWidth:700 }}>
      <h1 style={{ fontSize:'1.8rem', fontWeight:700, marginBottom:'0.3rem' }}>My Bookings</h1>
      <p style={{ color:'#6b7280', marginBottom:'1.5rem' }}>Enter your email to view your sessions</p>

      <form onSubmit={handleSearch} style={{ display:'flex', gap:'0.8rem', marginBottom:'2rem', flexWrap:'wrap' }}>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          style={{ flex:1, minWidth:220, padding:'0.65rem 1rem', border:'1.5px solid #e5e7eb', borderRadius:8, fontSize:'0.95rem', background:'#fff' }}/>
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'View Bookings'}
        </button>
      </form>

      {error && <div className="error-box">{error}</div>}

      {!loading && searched && bookings.length === 0 && !error && (
        <div className="empty-box">
          <p style={{ fontSize:'1.1rem', marginBottom:'0.5rem' }}>📭 No bookings found</p>
          <p>No sessions booked with this email yet.</p>
        </div>
      )}

      <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
        {bookings.map((b) => <BookingCard key={b._id} booking={b}/>)}
      </div>

      {bookings.length > 0 && (
        <div style={{ marginTop:'1.5rem', padding:'1rem', background:'#f9fafb', borderRadius:10, fontSize:'0.85rem', color:'#6b7280' }}>
          <strong>Status guide:</strong> &nbsp;
          <span className="status-Pending">Pending</span> — awaiting confirmation &nbsp;·&nbsp;
          <span className="status-Confirmed">Confirmed</span> — session confirmed &nbsp;·&nbsp;
          <span className="status-Completed">Completed</span> — session done
        </div>
      )}
    </div>
  );
}