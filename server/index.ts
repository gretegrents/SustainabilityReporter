import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Mock data store
let dataStore: any[] = [];

app.get('/api/metrics', (req, res) => {
  const metrics = {
    totalEmissions: dataStore.reduce((sum, d) => sum + (d.emissions?.co2e || 0), 0),
    energyConsumption: dataStore.filter(d => d.category === 'energy').reduce((sum, d) => sum + parseFloat(d.value), 0),
    waterUsage: dataStore.filter(d => d.category === 'water').reduce((sum, d) => sum + parseFloat(d.value), 0),
    wasteGenerated: dataStore.filter(d => d.category === 'waste').reduce((sum, d) => sum + parseFloat(d.value), 0),
    trend: [
      { month: 'Jan', emissions: 120 },
      { month: 'Feb', emissions: 135 },
      { month: 'Mar', emissions: 128 },
      { month: 'Apr', emissions: 142 },
      { month: 'May', emissions: 138 },
      { month: 'Jun', emissions: 145 }
    ]
  };
  res.json(metrics);
});

app.post('/api/data', (req, res) => {
  const entry = { ...req.body, id: Date.now() };
  dataStore.push(entry);
  res.json({ success: true, entry });
});

app.post('/api/forecast', (req, res) => {
  const forecast = {
    data: [
      { month: 'Jul', historical: 145, forecast: null, target: 140 },
      { month: 'Aug', historical: null, forecast: 148, target: 138 },
      { month: 'Sep', historical: null, forecast: 152, target: 136 },
      { month: 'Oct', historical: null, forecast: 155, target: 134 },
      { month: 'Nov', historical: null, forecast: 158, target: 132 },
      { month: 'Dec', historical: null, forecast: 160, target: 130 }
    ],
    insights: [
      'Emissions trending 8% above target trajectory',
      'Energy consumption is the primary driver of increase',
      'Recommend implementing energy efficiency measures',
      'Target reduction of 15% achievable with renewable energy adoption'
    ]
  };
  res.json(forecast);
});

app.post('/api/reports', (req, res) => {
  const { type } = req.body;
  res.json({ success: true, message: `${type} report generated`, downloadUrl: `/reports/${type}-${Date.now()}.pdf` });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
