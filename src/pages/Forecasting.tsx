import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { generateForecast } from '../services/api';

export default function Forecasting() {
  const [forecast, setForecast] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const data = await generateForecast();
    setForecast(data);
    setLoading(false);
  };

  return (
    <div className="container" style={{ paddingTop: '30px' }}>
      <h2 style={{ marginBottom: '20px' }}>AI-Driven Forecasting</h2>
      
      <div style={{ background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <p style={{ marginBottom: '20px', color: '#666' }}>
          Generate emissions forecasts based on historical data and trends using AI models.
        </p>
        
        <button onClick={handleGenerate} disabled={loading} style={{ background: '#9b59b6', color: 'white', marginBottom: '30px' }}>
          {loading ? 'Generating...' : 'Generate Forecast'}
        </button>

        {forecast && (
          <>
            <h3 style={{ marginBottom: '20px' }}>12-Month Emissions Forecast</h3>
            <LineChart width={1100} height={400} data={forecast.data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="historical" stroke="#3498db" strokeWidth={2} name="Historical" />
              <Line type="monotone" dataKey="forecast" stroke="#e74c3c" strokeWidth={2} strokeDasharray="5 5" name="Forecast" />
              <Line type="monotone" dataKey="target" stroke="#27ae60" strokeWidth={2} strokeDasharray="3 3" name="Target" />
            </LineChart>

            <div style={{ marginTop: '30px', padding: '20px', background: '#ecf0f1', borderRadius: '6px' }}>
              <h4>Insights</h4>
              <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
                {forecast.insights?.map((insight: string, idx: number) => (
                  <li key={idx} style={{ marginBottom: '8px' }}>{insight}</li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
