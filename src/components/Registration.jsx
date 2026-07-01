import React, { useState } from 'react';
import { Users, UserPlus } from 'lucide-react';

function Registration() {
  const [activeTab, setActiveTab] = useState('user');

  return (
    <div className="glass-panel" style={{ marginTop: '2rem' }}>
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <Users className="gradient-text" /> Identity & Registration
      </h2>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
        <button 
          onClick={() => setActiveTab('user')}
          className="btn" 
          style={{ background: activeTab === 'user' ? 'var(--primary)' : 'transparent', color: activeTab === 'user' ? '#fff' : 'var(--text-color)', border: '1px solid var(--primary)' }}>
          User Registration
        </button>
        <button 
          onClick={() => setActiveTab('client')}
          className="btn" 
          style={{ background: activeTab === 'client' ? 'var(--primary)' : 'transparent', color: activeTab === 'client' ? '#fff' : 'var(--text-color)', border: '1px solid var(--primary)' }}>
          Client / Fleet Manager
        </button>
      </div>

      <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={(e) => e.preventDefault()}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Full Name / Entity Name</label>
            <input type="text" placeholder="Enter name" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'var(--text-color)' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Contact ID / Phone</label>
            <input type="text" placeholder="+91 00000 00000" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'var(--text-color)' }} />
          </div>
        </div>

        {activeTab === 'client' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Attendee Details (Mechanic/Driver)</label>
              <input type="text" placeholder="Attendee Name" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'var(--text-color)' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Fleet Vehicle Count</label>
              <input type="number" placeholder="0" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'var(--text-color)' }} />
            </div>
          </div>
        )}

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Primary Service Location</label>
          <select style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'var(--text-color)' }}>
            <option value="delhi">New Delhi - Central Hub</option>
            <option value="mumbai">Mumbai - Coastal Station</option>
            <option value="bengaluru">Bengaluru - Tech Park</option>
          </select>
        </div>

        <button className="btn" style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
          <UserPlus size={18} /> Register {activeTab === 'user' ? 'User' : 'Client'}
        </button>
      </form>
    </div>
  );
}

export default Registration;
