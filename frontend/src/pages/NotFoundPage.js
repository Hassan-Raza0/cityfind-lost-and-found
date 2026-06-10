import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign:'center', padding:'100px 24px 80px' }}>
      <div style={{ fontSize:'5rem', marginBottom:16 }}>🔍</div>
      <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:'2.4rem', color:'var(--text)', marginBottom:12 }}>Page Not Found</h1>
      <p style={{ color:'var(--text-muted)', fontSize:'1rem', marginBottom:32, maxWidth:420, margin:'0 auto 32px' }}>
        Looks like this page got lost too. Let's help you find your way back.
      </p>
      <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
        <button className="btn btn-ghost btn-lg" onClick={() => navigate(-1)}>← Go Back</button>
        <Link to="/" className="btn btn-primary btn-lg">🏠 Home</Link>
        <Link to="/items" className="btn btn-outline btn-lg">Browse Items</Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
