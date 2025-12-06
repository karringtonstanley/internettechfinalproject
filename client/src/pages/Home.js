// home page 
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PartCard from '../components/PartCard';

const API_BASE = 'http://localhost:4000';

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/parts`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setFeatured(data.slice(0, 3));
      } catch (e) {
        console.error('Home fetch error:', e.message);
      }
    })();
  }, []);

  return (
    <div>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-left">
            <div className="hero-badge">Fast • Simple • Local</div>
            <h1 className="hero-title">
              Find the right part for your car — or sell one in minutes.
            </h1>
            <p className="hero-sub">
              A clean marketplace for searching and listing automotive
              parts by make, model, year, and keyword.
            </p>
            <div className="hero-actions">
              <Link to="/buy" className="btn btn-primary">
                Browse Parts
              </Link>
              <Link to="/sell" className="btn btn-ghost">
                List a Part
              </Link>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-panel">
              <div className="hero-panel-title">Popular Searches</div>
              <div className="hero-chip-row">
                <span className="chip">Honda Civic</span>
                <span className="chip">Toyota Camry</span>
                <span className="chip">Brake Pads</span>
                <span className="chip">Headlights</span>
                <span className="chip">Alternator</span>
              </div>
              <div className="hero-panel-foot">
                Tip: Use the Buy page filters for quick results.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container section-head">
          <h2>Featured Listings</h2>
          <Link to="/buy" className="text-link">
            View all →
          </Link>
        </div>

        <div className="container grid-3">
          {featured.length === 0 ? (
            <div className="empty">
              No featured parts yet. Try seeding or adding a listing.
            </div>
          ) : (
            featured.map((p) => <PartCard key={p._id} part={p} />)
          )}
        </div>
      </section>
    </div>
  );
}
