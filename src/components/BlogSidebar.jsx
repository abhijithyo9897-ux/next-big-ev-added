import React from 'react';
import { BookOpen, Shield, Droplets, Zap } from 'lucide-react';

function BlogSidebar() {
  const blogs = [
    {
      id: 1,
      icon: <Shield size={18} className="gradient-text" />,
      title: "The 7-Second Safety Interlock",
      content: "Preventing massive electrical arcs in 800V architectures requires a precise digital handshake. The 7-Second Safety sequence executes a mechanical latch verification (0-1.5s), an active IMD insulation scan (1.5-3.5s), a cryptographic wBMS authentication (3.5-5.5s), and finally a Pre-Charge capacitor equalization before sending full traction current."
    },
    {
      id: 2,
      icon: <Droplets size={18} className="gradient-text" />,
      title: "Archimedes' Buoyant Lift Station",
      content: "Lifting a 500kg battery requires massive electrical winches—unless you use physics. By submerging the battery cradle in a high-density fluid tank, Archimedes' Buoyancy Principle neutralizes 95% of the battery's dead-weight. A tiny fractional motor handles the remaining 5%, drastically reducing station mechanical wear."
    },
    {
      id: 3,
      icon: <Zap size={18} className="gradient-text" />,
      title: "The 75% Efficiency Masterstroke",
      content: "Why did we reject the 99% solid-state packing limit? To save the single-cell swap. Targeting 75% volumetric efficiency leaves exactly 25% of the internal cavity open for solderless clip-on interconnects and robust thermal cooling channels, allowing technicians to swap individual decaying cells using the Master Key."
    }
  ];

  return (
    <div className="glass-panel" style={{ height: '100%', position: 'sticky', top: '2rem' }}>
      <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
        <BookOpen className="gradient-text" /> Engineering Logs
      </h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {blogs.map(blog => (
          <article key={blog.id}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', fontSize: '1.1rem' }}>
              {blog.icon} {blog.title}
            </h4>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
              {blog.content}
            </p>
            <a href="#" style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 'bold', textDecoration: 'none', display: 'inline-block', marginTop: '0.5rem' }}>
              Read Full Technical Spec &rarr;
            </a>
          </article>
        ))}
      </div>
      
      <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px dashed var(--border)' }}>
        <h4 style={{ margin: '0 0 0.5rem 0' }}>Join the Network</h4>
        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
          Transition your logistics fleet to the Bharat NBT Ecosystem today.
        </p>
        <button className="btn" style={{ width: '100%' }}>Download Prospectus</button>
      </div>
    </div>
  );
}

export default BlogSidebar;
