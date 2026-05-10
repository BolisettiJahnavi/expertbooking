import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchExpertById } from '../services/api';
import socket from '../services/socket';

export default function ExpertDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expert, setExpert]     = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [selected, setSelected] = useState({ date:'', time:'' });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await fetchExpertById(id);
        setExpert(data.expert);
      } catch (err) { setError(err.response?.data?.error || 'Failed to load expert'); }
      finally { setLoading(false); }
    };
    load();
  }, [id]);

  // REAL-TIME: listen for slot-booked events
  useEffect(() => {
    const handler = ({ expertId, date, timeSlot }) => {
      if (expertId !== id) return;
      setExpert((prev) => prev ? {
        ...prev,
        timeSlots: prev.timeSlots.map((s) =>
          s.date === date && s.time === timeSlot ? { ...s, isBooked:true } : s
        ),
      } : prev);
    };
    socket.on('slot-booked', handler);
    return () => socket.off('slot-booked', handler);
  }, [id]);

  const slotsByDate = {};
  if (expert) {
    for (const slot of expert.timeSlots) {
      if (!slotsByDate[slot.date]) slotsByDate[slot.date] = [];
      slotsByDate[slot.date].push(slot);
    }
  }

  const handleBook = () => {
    if (!selected.date || !selected.time) { alert('Please select a time slot first'); return; }
    navigate(`/experts/${id}/book`, { state: { expert, date:selected.date, timeSlot:selected.time } });
  };

  if (loading) return <div className="loading-wrap"><div className="spinner"/><p style={{ color:'#6b7280' }}>Loading...</p></div>;
  if (error)   return <div className="container"><div className="error-box">{error}</div></div>;

  const stars = '★'.repeat(Math.round(expert.rating)) + '☆'.repeat(5 - Math.round(expert.rating));

  return (
    <div className="container" style={{ maxWidth:800 }}>
      <div className="card" style={{ display:'flex', gap:'1.5rem', alignItems:'center', marginBottom:'1.5rem' }}>
        <img src={expert.avatar||`https://i.pravatar.cc/120?u=${expert._id}`} alt={expert.name}
          style={{ width:100, height:100, borderRadius:'50%', objectFit:'cover', border:'3px solid #e8eaf0' }}/>
        <div style={{ flex:1 }}>
          <h1 style={{ fontSize:'1.5rem', fontWeight:700 }}>{expert.name}</h1>
          <span className="badge badge-blue" style={{ margin:'0.3rem 0', display:'inline-block' }}>{expert.category}</span>
          <p style={{ color:'#6b7280', fontSize:'0.9rem', marginTop:'0.3rem' }}>{expert.bio}</p>
          <div style={{ display:'flex', gap:'1.5rem', marginTop:'0.8rem', fontSize:'0.88rem', color:'#555' }}>
            <span>🎓 {expert.experience} yrs</span>
            <span style={{ color:'#f59e0b' }}>{stars} ({expert.rating})</span>
            <span>💰 ₹{expert.hourlyRate}/hr</span>
          </div>
        </div>
      </div>

      <p style={{ fontSize:'0.82rem', color:'#4f46e5', marginBottom:'1rem', fontWeight:500 }}>
        🟢 Live — slots update in real time when booked by others
      </p>

      {Object.entries(slotsByDate).map(([date, slots]) => (
        <div key={date} className="card" style={{ marginBottom:'1rem' }}>
          <h3 style={{ fontSize:'0.95rem', fontWeight:700, marginBottom:'0.8rem', color:'#374151' }}>
            📅 {new Date(date+'T00:00:00').toLocaleDateString('en-IN',{ weekday:'long', day:'numeric', month:'long' })}
          </h3>
          <div style={{ display:'flex', flexWrap:'wrap', gap:'0.5rem' }}>
            {slots.map((slot) => (
              <button key={slot.time}
                className={`slot-btn${slot.isBooked?' booked':''}${selected.date===date&&selected.time===slot.time?' selected':''}`}
                disabled={slot.isBooked}
                onClick={() => setSelected({ date, time:slot.time })}>
                {slot.time}{slot.isBooked?' ✗':''}
              </button>
            ))}
          </div>
        </div>
      ))}

      {selected.date && (
        <div style={{ background:'#eef2ff', borderRadius:10, padding:'1rem 1.5rem', marginTop:'0.5rem', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div>
            <p style={{ fontWeight:600 }}>Selected: {selected.date} at {selected.time}</p>
            <p style={{ fontSize:'0.85rem', color:'#6b7280' }}>₹{expert.hourlyRate} for 1 hour</p>
          </div>
          <button className="btn btn-primary" onClick={handleBook}>Book Now →</button>
        </div>
      )}
    </div>
  );
}