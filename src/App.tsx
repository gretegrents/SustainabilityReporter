import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import DataEntry from './pages/DataEntry';
import Regulations from './pages/Regulations';
import Forecasting from './pages/Forecasting';
import Reports from './pages/Reports';

function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh' }}>
        <nav style={{ background: '#2c3e50', color: 'white', padding: '15px 0' }}>
          <div className="container" style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
            <h1 style={{ fontSize: '20px', margin: 0 }}>🌱 Sustainability Reporting</h1>
            <div style={{ display: 'flex', gap: '20px' }}>
              <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
              <Link to="/data-entry" style={{ color: 'white', textDecoration: 'none' }}>Data Entry</Link>
              <Link to="/regulations" style={{ color: 'white', textDecoration: 'none' }}>Regulations</Link>
              <Link to="/forecasting" style={{ color: 'white', textDecoration: 'none' }}>Forecasting</Link>
              <Link to="/reports" style={{ color: 'white', textDecoration: 'none' }}>Reports</Link>
            </div>
          </div>
        </nav>
        
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/data-entry" element={<DataEntry />} />
          <Route path="/regulations" element={<Regulations />} />
          <Route path="/forecasting" element={<Forecasting />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
