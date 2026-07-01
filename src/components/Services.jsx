import React from 'react';
import { BatteryCharging, Drone, Activity, Map, Settings } from 'lucide-react';

function Services() {
  const services = [
    {
      id: 'retrofit',
      icon: <Settings size={24} />,
      title: 'Universal Retrofit Cradle (URC)',
      description: 'Rescue legacy EVs from obsolescence. A bolt-on exoskeleton that accepts the universal swappable Hexagonal Frustum pack. Features a Hybrid External Energy Slot for self-house charging access.',
      price: '₹25,000 / installation',
      time: '4 hours setup',
      terms: 'Compatible with major factory platforms (Tata, MG, Mahindra). Requires structural clearance of 160mm ground height.',
      info: 'Instantly transitions fixed-battery vehicles to 3-minute swaps via a built-in CAN-bus protocol translator gateway.'
    },
    {
      id: 'drone',
      icon: <Drone size={24} />,
      title: 'GPS Drone Emergency Airlift',
      description: 'Stranded? Request an emergency 75kg split module airlift directly to your exact GPS coordinates via the app.',
      price: '₹800 / drop',
      time: '15 - 30 minutes',
      terms: 'Subject to local airspace regulations. Drone requires a 2x2 meter clear landing radius. Guaranteed up to 60-80 km of emergency range.',
      info: 'Uses RTK GPS beacon from your smartphone to guide the heavy cargo drone to within a 2 cm tolerance.'
    },
    {
      id: 'routing',
      icon: <Map size={24} />,
      title: '3-Tier Predictive Routing',
      description: 'Never drive to an empty station. Channel A maintains 100% full capacity. If a station hits 0%, it is automatically blacklisted from your navigation map.',
      price: 'Included in App Subscription',
      time: 'Real-time',
      terms: 'Requires active vehicle connectivity. Predictive reservation lock secures a pack 15-20 minutes prior to arrival.',
      info: 'Channel B operates at 50% default capacity to buffer grid spikes and provide elastic V2G stability.'
    }
  ];

  return (
    <div className="glass-panel">
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <Activity className="gradient-text" /> Ecosystem Services
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {services.map(svc => (
          <div key={svc.id} style={{ 
            border: '1px solid var(--border)', 
            borderRadius: '12px', 
            padding: '1.5rem',
            background: 'rgba(255, 255, 255, 0.02)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0, color: 'var(--primary)' }}>
                {svc.icon} {svc.title}
              </h3>
              <span style={{ 
                background: 'var(--card-bg)', 
                padding: '0.25rem 0.75rem', 
                borderRadius: '99px', 
                fontSize: '0.9rem',
                border: '1px solid var(--border)',
                fontWeight: '600'
              }}>{svc.price}</span>
            </div>
            <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>{svc.description}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', fontSize: '0.9rem', color: 'var(--text-color)', opacity: 0.8 }}>
              <div><strong>Time / Constraint:</strong> {svc.time}</div>
              <div><strong>T&C:</strong> {svc.terms}</div>
              <div style={{ gridColumn: '1 / -1' }}><strong>Detail Info:</strong> {svc.info}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
