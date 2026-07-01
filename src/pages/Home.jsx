import React from 'react';
import Services from '../components/Services';
import Registration from '../components/Registration';
import PurchaseCenter from '../components/PurchaseCenter';
import BlogSidebar from '../components/BlogSidebar';

function Home() {
  return (
    <div className="layout-grid">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <section className="hero">
          <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
            Next Big EV Infrastructure
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
            The universal swappable battery ecosystem. Eliminating charging wait times, rescuing legacy vehicles with retrofit cradles, and balancing the grid with 3-tier smart occupancy routing.
          </p>
        </section>

        <Services />
        <PurchaseCenter />
        <Registration />
      </div>

      <aside>
        <BlogSidebar />
      </aside>
    </div>
  );
}

export default Home;
