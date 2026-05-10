import React from 'react';

export default function BookingCard({ booking }) {
  const expert = booking.expertId;
  return (
    <div className="card" style={{ display:'flex', gap:'1rem', alignItems:'flex-start' }}>
      <img
        src={expert?.avatar || `https://i.pravatar.cc/60?u=${expert?._id}`}
        alt={expert?.name}
        style={{ width:56, height:56, borderRadius:'50%', objectFit:'cover', flexShrink:0 }}
      />
      <div style={{ flex:1 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'0.4rem' }}>
          <h4 style={{ fontWeight:700 }}>{expert?.name}</h4>
          <span className={`status-${booking.status}`}>{booking.status}</span>
        </div>
        <p style={{ fontSize:'0.85rem', color:'#6b7280', marginBottom:'0.3rem' }}>
          📅 {booking.date} &nbsp;⏰ {booking.timeSlot}
        </p>
        <p style={{ fontSize:'0.85rem', color:'#6b7280' }}>🏷 {expert?.category}</p>
        {booking.notes && (
          <p style={{ fontSize:'0.83rem', color:'#9ca3af', marginTop:'0.4rem', fontStyle:'italic' }}>"{booking.notes}"</p>
        )}
        <p style={{ fontSize:'0.78rem', color:'#d1d5db', marginTop:'0.5rem' }}>
          Booked on {new Date(booking.createdAt).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}