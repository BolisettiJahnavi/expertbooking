import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ExpertCard({ expert }) {
  const navigate = useNavigate();
  const stars = '★'.repeat(Math.round(expert.rating)) + '☆'.repeat(5 - Math.round(expert.rating));

  return (
    <div className="card" style={{ display:'flex', flexDirection:'column', gap:'0.8rem' }}>
      <div style={{ display:'flex', gap:'1rem', alignItems:'center' }}>
        <img
          src={expert.avatar || `https://i.pravatar.cc/80?u=${expert._id}`}
          alt={expert.name}
          style={{ width:60, height:60, borderRadius:'50%', objectFit:'cover', border:'2px solid #e8eaf0' }}
        />
        <div>
          <h3 style={{ fontSize:'1rem', fontWeight:700, marginBottom:'0.2rem' }}>{expert.name}</h3>
          <span className="badge badge-blue">{expert.category}</span>
        </div>
      </div>
      <p style={{ fontSize:'0.88rem', color:'#6b7280', lineHeight:1.5 }}>{expert.bio?.slice(0,90)}...</p>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.85rem', color:'#555' }}>
        <span>🎓 {expert.experience} yrs</span>
        <span style={{ color:'#f59e0b' }}>{stars} ({expert.rating})</span>
        <span>💰 ₹{expert.hourlyRate}/hr</span>
      </div>
      <button className="btn btn-primary" style={{ width:'100%', marginTop:'0.4rem' }}
        onClick={() => navigate(`/experts/${expert._id}`)}>
        View Profile & Book
      </button>
    </div>
  );
}