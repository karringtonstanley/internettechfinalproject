// sell page 
import React, { useState } from 'react';
import { MAKES, MAKE_MODEL_MAP, YEARS } from '../data/vehicleData';

const API_BASE = 'http://localhost:4000';

export default function Sell() {
  const [newPart, setNewPart] = useState({ //sell optoins 
    title: '',
    description: '',
    price: '',
    condition: 'Used',
    make: '',
    model: '',
    year: '',
    sellerName: '',
  });

  const [status, setStatus] = useState({ type: '', msg: '' });

  function handleChange(e) {
    setNewPart({ ...newPart, [e.target.name]: e.target.value });
  }

  function handleMakeChange(e) {
    const newMake = e.target.value;
    // Reset model when make changes
    setNewPart({
      ...newPart,
      make: newMake,
      model: '',
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: '', msg: '' });

    try {
      const payload = {
        ...newPart,
        price: Number(newPart.price),
        year: Number(newPart.year),
      };

      const res = await fetch(`${API_BASE}/api/parts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`HTTP ${res.status} - ${text || 'error'}`);
      }

      await res.json();

      setStatus({ type: 'success', msg: 'Part listed successfully!' });

      setNewPart({
        title: '',
        description: '',
        price: '',
        condition: 'Used',
        make: '',
        model: '',
        year: '',
        sellerName: '',
      });
    } catch (err) {
      console.error('Error creating part:', err.message);
      setStatus({ type: 'error', msg: 'Could not list part. Check console.' });
    }
  }

  return (
    <div className="container page">
      <div className="page-head">
        <h1>Sell a Part</h1>
        <p className="muted">
          Fill out the details below to list your part.
        </p>
      </div>

      <div className="sell-layout">
        {/* MAIN FORM PANEL */}
        <div className="sell-panel">
          <div className="panel-title">Listing Details</div>

          {status.msg && (
            <div className={`status ${status.type}`}>{status.msg}</div>
          )}

          <form className="sell-form" onSubmit={handleSubmit}>
            <div className="grid-2">
              <label>
                Title
                <input
                  name="title"
                  value={newPart.title}
                  onChange={handleChange}
                  placeholder="Alternator"
                  required
                />
              </label>

              <label>
                Price
                <input
                  name="price"
                  type="number"
                  value={newPart.price}
                  onChange={handleChange}
                  placeholder="150"
                  required
                />
              </label>
            </div>

            <label>
              Description
              <textarea
                name="description"
                value={newPart.description}
                onChange={handleChange}
                placeholder="Condition, notes, fitment details..."
              />
            </label>

            <div className="grid-3">
              <label>
                Condition
                <select
                  name="condition"
                  value={newPart.condition}
                  onChange={handleChange}
                >
                  <option value="New">New</option>
                  <option value="Used">Used</option>
                  <option value="Refurbished">Refurbished</option>
                </select>
              </label>

              <label>
                Year
                <select
                  name="year"
                  value={newPart.year}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Year</option>
                  {YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Your Name
                <input
                  name="sellerName"
                  value={newPart.sellerName}
                  onChange={handleChange}
                  placeholder="Karrington"
                  required
                />
              </label>
            </div>

            <div className="grid-2">
              <label>
                Make
                <select
                  name="make"
                  value={newPart.make}
                  onChange={handleMakeChange}
                  required
                >
                  <option value="">Select Make</option>
                  {MAKES.map((make) => (
                    <option key={make} value={make}>
                      {make}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Model
                <select
                  name="model"
                  value={newPart.model}
                  onChange={handleChange}
                  disabled={!newPart.make}
                  required
                >
                  <option value="">
                    {newPart.make ? 'Select Model' : 'Select Make First'}
                  </option>
                  {newPart.make &&
                    (MAKE_MODEL_MAP[newPart.make] || []).map((model) => (
                      <option key={model} value={model}>
                        {model}
                      </option>
                    ))}
                </select>
              </label>
            </div>

            <button className="btn btn-primary btn-wide" type="submit">
              Publish Listing
            </button>
          </form>
        </div>

        {/* SIDE PANEL (optional tips area) */}
        <div className="sell-side">
          <div className="sell-side-card">
            <div className="panel-title">Listing Tips</div>
            <ul>
              <li>Use clear part names (e.g., “Front Brake Pads”).</li>
              <li>Add fitment details in the description.</li>
              <li>Price competitively for faster interest.</li>
              <li>Choose the correct condition.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
