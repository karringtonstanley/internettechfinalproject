// buy page 
import React, { useEffect, useState } from 'react';
import PartCard from '../components/PartCard';
import { MAKES, MAKE_MODEL_MAP, YEARS } from '../data/vehicleData';

const API_BASE = 'http://localhost:4000';

export default function Buy() {
  const [parts, setParts] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({ // filters for car type 
    make: '',
    model: '',
    year: '',
    q: '',
  });

  async function fetchParts(currentFilters = filters) {
    try {
      setLoading(true);

      const params = new URLSearchParams();
      if (currentFilters.make) params.append('make', currentFilters.make);
      if (currentFilters.model) params.append('model', currentFilters.model);
      if (currentFilters.year) params.append('year', currentFilters.year);
      if (currentFilters.q) params.append('q', currentFilters.q);

      const url = `${API_BASE}/api/parts${params.toString() ? `?${params.toString()}` : ''}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      setParts(data);
    } catch (err) {
      console.error('Error fetching parts:', err.message);
      alert('Could not fetch parts. Check console.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchParts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleKeywordChange(e) {
    setFilters({ ...filters, q: e.target.value });
  }

  function handleMakeChange(e) {
    const newMake = e.target.value;
    // Reset model when make changes
    setFilters({
      ...filters,
      make: newMake,
      model: '',
    });
  }

  function handleModelChange(e) {
    setFilters({ ...filters, model: e.target.value });
  }

  function handleYearChange(e) {
    setFilters({ ...filters, year: e.target.value });
  }

  function handleFilterSubmit(e) {
    e.preventDefault();
    fetchParts();
  }

  function handleReset() {
    const cleared = { make: '', model: '', year: '', q: '' };
    setFilters(cleared);
    fetchParts(cleared);
  }

  return (
    <div className="container page">
      <div className="page-head">
        <h1>Buy Parts</h1>
        <p className="muted">
          Filter by make, model, year, or search by keyword.
        </p>
      </div>

      <div className="buy-layout">
        {/* FILTER PANEL */}
        <aside className="filter-panel">
          <div className="panel-title">Filters</div>

          <form onSubmit={handleFilterSubmit} className="filter-form">
            {/* MAKE */}
            <label>
              Make
              <select name="make" value={filters.make} onChange={handleMakeChange}>
                <option value="">All Makes</option>
                {MAKES.map((make) => (
                  <option key={make} value={make}>
                    {make}
                  </option>
                ))}
              </select>
            </label>

            {/* MODEL */}
            <label>
              Model
              <select
                name="model"
                value={filters.model}
                onChange={handleModelChange}
                disabled={!filters.make}
              >
                <option value="">
                  {filters.make ? 'All Models' : 'Select Make First'}
                </option>
                {filters.make &&
                  (MAKE_MODEL_MAP[filters.make] || []).map((model) => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))}
              </select>
            </label>

            {/* YEAR */}
            <label>
              Year
              <select name="year" value={filters.year} onChange={handleYearChange}>
                <option value="">All Years</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </label>

            {/* KEYWORD */}
            <label>
              Keyword
              <input
                name="q"
                value={filters.q}
                onChange={handleKeywordChange}
                placeholder="alternator, brakes..."
              />
            </label>

            <div className="filter-actions">
              <button className="btn btn-primary" type="submit">
                Search
              </button>
              <button className="btn btn-ghost" type="button" onClick={handleReset}>
                Reset
              </button>
            </div>
          </form>
        </aside>

        {/* RESULTS PANEL */}
        <section className="results-panel">
          <div className="results-head">
            <div className="results-title">
              {loading ? 'Loading…' : `${parts.length} result(s)`}
            </div>
          </div>

          {!loading && parts.length === 0 ? (
            <div className="empty">
              No parts found. Try changing filters or listing a new part.
            </div>
          ) : (
            <div className="grid-3">
              {parts.map((part) => (
                <PartCard key={part._id} part={part} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
