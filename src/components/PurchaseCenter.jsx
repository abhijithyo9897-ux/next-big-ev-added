import React, { useState } from 'react';
import { Package, Truck, Clock, CheckCircle } from 'lucide-react';

function PurchaseCenter() {
  const [deliveryMode, setDeliveryMode] = useState('collection');
  const [tokenGenerated, setTokenGenerated] = useState(false);

  const handleGenerate = (e) => {
    e.preventDefault();
    setTokenGenerated(true);
  };

  return (
    <div className="glass-panel" style={{ marginTop: '2rem' }}>
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <Package className="gradient-text" /> Purchase & Collection Center
      </h2>
      
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        Manage your online placed orders, allocate collection tokens, and track your delivery windows for aftermarket cradles and universal battery kits.
      </p>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
          <input 
            type="radio" 
            checked={deliveryMode === 'collection'} 
            onChange={() => setDeliveryMode('collection')} 
          /> 
          Station Collection
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
          <input 
            type="radio" 
            checked={deliveryMode === 'delivery'} 
            onChange={() => setDeliveryMode('delivery')} 
          /> 
          Home Delivery
        </label>
      </div>

      {!tokenGenerated ? (
        <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Order ID</label>
            <input type="text" placeholder="EV-ORD-XXXX" required style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)', color: 'var(--text-color)' }} />
          </div>
          <button type="submit" className="btn" style={{ alignSelf: 'flex-start' }}>
            Generate Token Window
          </button>
        </form>
      ) : (
        <div style={{ border: '1px solid var(--primary)', borderRadius: '12px', padding: '1.5rem', background: 'rgba(91, 75, 138, 0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle size={20} /> Token Allocated
            </h3>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', letterSpacing: '2px' }}>TKN-0482</span>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.95rem' }}>
            {deliveryMode === 'collection' ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Package size={16} /> <strong>Window Number:</strong> W-04
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={16} /> <strong>Collection Time:</strong> 14:30 - 15:00
                </div>
                <p style={{ gridColumn: '1 / -1', margin: 0, opacity: 0.8, fontSize: '0.85rem' }}>
                  Please present your token at Window W-04 during the allocated time to collect your Retrofit Cradle kit.
                </p>
              </>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Truck size={16} /> <strong>Dispatch Hub:</strong> North Zone Depot
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={16} /> <strong>Est. Arrival:</strong> Today, 16:00
                </div>
                <p style={{ gridColumn: '1 / -1', margin: 0, opacity: 0.8, fontSize: '0.85rem' }}>
                  Live tracking link has been sent to your registered mobile number via SMS.
                </p>
              </>
            )}
          </div>
          <button onClick={() => setTokenGenerated(false)} className="btn" style={{ marginTop: '1.5rem', background: 'transparent', border: '1px solid var(--primary)', color: 'var(--text-color)' }}>
            Track Another Order
          </button>
        </div>
      )}
    </div>
  );
}

export default PurchaseCenter;
