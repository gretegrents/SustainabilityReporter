import { useState } from 'react';
import { calculateEmissions } from '../services/calculations';
import { saveData } from '../services/api';

export default function DataEntry() {
  const [formData, setFormData] = useState({
    category: 'energy',
    value: '',
    unit: 'kWh',
    date: new Date().toISOString().split('T')[0]
  });
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emissions = calculateEmissions(formData.category, parseFloat(formData.value), formData.unit);
    setResult(emissions);
    await saveData({ ...formData, emissions });
  };

  return (
    <div className="container" style={{ paddingTop: '30px' }}>
      <h2 style={{ marginBottom: '20px' }}>Data Entry</h2>
      
      <div style={{ background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', maxWidth: '600px' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Category</label>
            <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
              <option value="energy">Energy Consumption</option>
              <option value="transport">Transportation</option>
              <option value="waste">Waste</option>
              <option value="water">Water</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Value</label>
            <input type="number" step="0.01" value={formData.value} onChange={(e) => setFormData({ ...formData, value: e.target.value })} required />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Unit</label>
            <select value={formData.unit} onChange={(e) => setFormData({ ...formData, unit: e.target.value })}>
              <option value="kWh">kWh</option>
              <option value="MWh">MWh</option>
              <option value="km">km</option>
              <option value="kg">kg</option>
              <option value="m3">m³</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Date</label>
            <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
          </div>

          <button type="submit" style={{ background: '#27ae60', color: 'white', padding: '12px', fontSize: '16px' }}>
            Calculate & Save
          </button>
        </form>

        {result && (
          <div style={{ marginTop: '20px', padding: '15px', background: '#ecf0f1', borderRadius: '6px' }}>
            <h4>Calculated Emissions</h4>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#e74c3c', marginTop: '10px' }}>
              {result.co2e.toFixed(2)} kg CO2e
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
