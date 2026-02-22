import { useState } from 'react';
import { generateReport } from '../services/api';

export default function Reports() {
  const [reportType, setReportType] = useState('annual');
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    setGenerating(true);
    await generateReport(reportType);
    setGenerating(false);
  };

  return (
    <div className="container" style={{ paddingTop: '30px' }}>
      <h2 style={{ marginBottom: '20px' }}>Generate Reports</h2>
      
      <div style={{ background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', maxWidth: '600px' }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Report Type</label>
          <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
            <option value="annual">Annual Sustainability Report</option>
            <option value="ghg">GHG Emissions Report</option>
            <option value="csrd">CSRD Compliance Report</option>
            <option value="tcfd">TCFD Report</option>
          </select>
        </div>

        <button onClick={handleGenerate} disabled={generating} style={{ background: '#e67e22', color: 'white', width: '100%' }}>
          {generating ? 'Generating...' : 'Generate Report'}
        </button>

        <div style={{ marginTop: '30px' }}>
          <h3 style={{ marginBottom: '15px' }}>Recent Reports</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {['Annual Report 2025.pdf', 'GHG Emissions Q4 2024.pdf', 'CSRD Compliance 2024.pdf'].map((report, idx) => (
              <div key={idx} style={{ padding: '15px', background: '#ecf0f1', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>📄 {report}</span>
                <button style={{ background: '#3498db', color: 'white', padding: '6px 12px', fontSize: '12px' }}>Download</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
