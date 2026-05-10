import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { createBooking } from '../services/api';

const validate = (f) => {
  const e = {};
  if (!f.name.trim())                           e.name  = 'Name is required';
  if (!/^\S+@\S+\.\S+$/.test(f.email))         e.email = 'Valid email is required';
  if (!/^[0-9+\-\s()]{7,15}$/.test(f.phone))  e.phone = 'Valid phone is required';
  return e;
};

export default function BookingForm() {
  const { id }   = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { expert, date, timeSlot } = location.state || {};

  const [form, setForm]       = useState({ name:'', email:'', phone:'', notes:'' });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiErr, setApiErr]   = useState('');

  if (!expert || !date || !timeSlot) return (
    <div className="container">
      <div className="error-box">
        <p>Invalid booking. Please go back and select a time slot.</p>
        <button className="btn btn-outline" style={{ marginTop:'1rem' }} onClick={() => navigate(-1)}>← Go Back</button>
      </div>
    </div>
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]:'' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true); setApiErr('');
    try {
      await createBooking({ expertId:expert._id, ...form, date, timeSlot });
      setSuccess(true);
    } catch (err) {
      setApiErr(err.response?.data?.error || 'Booking failed. Please try again.');
    } finally { setLoading(false); }
  };

  if (success) return (
    <div className="container" style={{ maxWidth:560, textAlign:'center' }}>
      <div className="success-box" style={{ padding:'2.5rem' }}>
        <div style={{ fontSize:'3rem', marginBottom:'0.8rem' }}>🎉</div>
        <h3>Booking Confirmed!</h3>
        <p style={{ marginTop:'0.5rem', color:'#166534' }}>
          Session with <strong>{expert.name}</strong> on <strong>{date}</strong> at <strong>{timeSlot}</strong>
        </p>
        <p style={{ marginTop:'0.5rem', fontSize:'0.88rem', color:'#166534' }}>Confirmation sent to <strong>{form.email}</strong></p>
      </div>
      <div style={{ display:'flex', gap:'1rem', justifyContent:'center', marginTop:'1.5rem' }}>
        <button className="btn btn-outline" onClick={() => navigate('/')}>Browse Experts</button>
        <button className="btn btn-primary" onClick={() => navigate('/my-bookings')}>My Bookings</button>
      </div>
    </div>
  );

  return (
    <div className="container" style={{ maxWidth:560 }}>
      <button onClick={() => navigate(-1)} style={{ background:'none', border:'none', color:'#4f46e5', fontWeight:600, marginBottom:'1rem', fontSize:'0.95rem' }}>← Back</button>
      <h1 style={{ fontSize:'1.5rem', fontWeight:700, marginBottom:'0.3rem' }}>Complete Your Booking</h1>
      <div style={{ background:'#eef2ff', borderRadius:10, padding:'0.8rem 1rem', marginBottom:'1.5rem', fontSize:'0.9rem' }}>
        <strong>{expert.name}</strong> · {date} · {timeSlot} · ₹{expert.hourlyRate}
      </div>
      {apiErr && <div className="error-box" style={{ marginBottom:'1rem' }}>{apiErr}</div>}
      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label>Full Name *</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name"/>
          {errors.name && <p className="error-msg">{errors.name}</p>}
        </div>
        <div className="form-group">
          <label>Email Address *</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com"/>
          {errors.email && <p className="error-msg">{errors.email}</p>}
        </div>
        <div className="form-group">
          <label>Phone Number *</label>
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 9876543210"/>
          {errors.phone && <p className="error-msg">{errors.phone}</p>}
        </div>
        <div className="form-group">
          <label>Date</label>
          <input value={date} readOnly style={{ background:'#f3f4f6', cursor:'not-allowed' }}/>
        </div>
        <div className="form-group">
          <label>Time Slot</label>
          <input value={timeSlot} readOnly style={{ background:'#f3f4f6', cursor:'not-allowed' }}/>
        </div>
        <div className="form-group">
          <label>Notes (optional)</label>
          <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} placeholder="Topic you'd like to discuss..."/>
        </div>
        <button className="btn btn-primary" type="submit" disabled={loading} style={{ width:'100%', padding:'0.8rem' }}>
          {loading ? 'Booking...' : 'Confirm Booking'}
        </button>
      </form>
    </div>
  );
}