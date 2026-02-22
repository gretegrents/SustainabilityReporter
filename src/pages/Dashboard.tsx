import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { fetchMetrics } from '../services/api';

export default function Dashboard() {
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    fetchMetrics().then(setMetrics);
  }, []);

  return (
    <div className="container" style={{ paddingTop: '30px' }}>
      <h2 style={{ marginBottom: '20px' }}>Sustainability Dashboard</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3 style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>Total CO2 Emissions</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#e74c3c' }}>{metrics?.totalEmissions || 0} tCO2e</p>
        </div>
        
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3 style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>Energy Consumption</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#3498db' }}>{metrics?.energyConsumption || 0} MWh</p>
        </div>
        
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3 style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>Water Usage</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#1abc9c' }}>{metrics?.waterUsage || 0} m³</p>
        </div>
        
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3 style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>Waste Generated</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#f39c12' }}>{metrics?.wasteGenerated || 0} tons</p>
        </div>
      </div>

      <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3 style={{ marginBottom: '20px' }}>Emissions Trend</h3>
        <LineChart width={1100} height={300} data={metrics?.trend || []}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="emissions" stroke="#e74c3c" strokeWidth={2} />
        </LineChart>
      </div>
    </div>
  );
}
