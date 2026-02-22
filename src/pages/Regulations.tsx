export default function Regulations() {
  const regulations = [
    {
      name: 'GHG Protocol',
      description: 'Corporate Accounting and Reporting Standard',
      link: 'https://ghgprotocol.org/corporate-standard',
      region: 'Global'
    },
    {
      name: 'CSRD (EU)',
      description: 'Corporate Sustainability Reporting Directive',
      link: 'https://finance.ec.europa.eu/capital-markets-union-and-financial-markets/company-reporting-and-auditing/company-reporting/corporate-sustainability-reporting_en',
      region: 'European Union'
    },
    {
      name: 'TCFD',
      description: 'Task Force on Climate-related Financial Disclosures',
      link: 'https://www.fsb-tcfd.org/',
      region: 'Global'
    },
    {
      name: 'CDP',
      description: 'Carbon Disclosure Project',
      link: 'https://www.cdp.net/',
      region: 'Global'
    },
    {
      name: 'ISO 14064',
      description: 'Greenhouse gases quantification and reporting',
      link: 'https://www.iso.org/standard/66453.html',
      region: 'Global'
    },
    {
      name: 'SEC Climate Disclosure',
      description: 'Climate-related disclosure rules',
      link: 'https://www.sec.gov/securities-topics/climate-esg',
      region: 'United States'
    }
  ];

  return (
    <div className="container" style={{ paddingTop: '30px' }}>
      <h2 style={{ marginBottom: '20px' }}>Regulations & Standards</h2>
      
      <div style={{ display: 'grid', gap: '20px' }}>
        {regulations.map((reg, idx) => (
          <div key={idx} style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <h3 style={{ marginBottom: '10px' }}>{reg.name}</h3>
                <p style={{ color: '#666', marginBottom: '10px' }}>{reg.description}</p>
                <span style={{ display: 'inline-block', padding: '4px 12px', background: '#3498db', color: 'white', borderRadius: '4px', fontSize: '12px' }}>
                  {reg.region}
                </span>
              </div>
              <a href={reg.link} target="_blank" rel="noopener noreferrer" style={{ padding: '8px 16px', background: '#27ae60', color: 'white', textDecoration: 'none', borderRadius: '6px' }}>
                View Details
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
