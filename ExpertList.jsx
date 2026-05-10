import React, { useState, useEffect, useCallback } from 'react';
import ExpertCard from '../components/ExpertCard';
import { fetchExperts } from '../services/api';

const CATEGORIES = ['','Technology','Finance','Health','Legal','Marketing','Design','Business','Education'];

export default function ExpertList() {
  const [experts, setExperts]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');
  const [search, setSearch]         = useState('');
  const [category, setCategory]     = useState('');
  const [page, setPage]             = useState(1);
  const [pagination, setPagination] = useState({});
  const [inputVal, setInputVal]     = useState('');

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const { data } = await fetchExperts({ page, limit:6, search, category });
      setExperts(data.experts);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load experts');
    } finally { setLoading(false); }
  }, [page, search, category]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    const t = setTimeout(() => { setSearch(inputVal); setPage(1); }, 400);
    return () => clearTimeout(t);
  }, [inputVal]);

  return (
    <div className="container">
      <h1 style={{ fontSize:'1.8rem', fontWeight:700, marginBottom:'0.3rem' }}>Find an Expert</h1>
      <p style={{ color:'#6b7280', marginBottom:'1.5rem' }}>Browse and book sessions with top professionals</p>

      <div style={{ display:'flex', gap:'1rem', marginBottom:'2rem', flexWrap:'wrap' }}>
        <input type="text" placeholder="🔍 Search by name..." value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          style={{ flex:1, minWidth:220, padding:'0.65rem 1rem', border:'1.5px solid #e5e7eb', borderRadius:8, fontSize:'0.95rem', background:'#fff' }}
        />
        <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}
          style={{ padding:'0.65rem 1rem', border:'1.5px solid #e5e7eb', borderRadius:8, fontSize:'0.95rem', background:'#fff', minWidth:170 }}>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c || 'All Categories'}</option>)}
        </select>
      </div>

      {loading && <div className="loading-wrap"><div className="spinner"/><p style={{ color:'#6b7280' }}>Loading experts...</p></div>}
      {!loading && error && <div className="error-box"><strong>Error:</strong> {error}<br/><button className="btn btn-outline" style={{ marginTop:'1rem' }} onClick={load}>Retry</button></div>}
      {!loading && !error && experts.length === 0 && <div className="empty-box"><p>😕 No experts found</p></div>}

      {!loading && !error && experts.length > 0 && (
        <>
          <p style={{ fontSize:'0.88rem', color:'#9ca3af', marginBottom:'1rem' }}>Showing {experts.length} of {pagination.total} experts</p>
          <div className="experts-grid">{experts.map((e) => <ExpertCard key={e._id} expert={e} />)}</div>
          {pagination.totalPages > 1 && (
            <div className="pagination">
              <button disabled={page===1} onClick={() => setPage(p=>p-1)}>‹</button>
              {Array.from({ length:pagination.totalPages },(_,i)=>i+1).map((p) => (
                <button key={p} className={p===page?'active':''} onClick={() => setPage(p)}>{p}</button>
              ))}
              <button disabled={page===pagination.totalPages} onClick={() => setPage(p=>p+1)}>›</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}