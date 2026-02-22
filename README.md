# Sustainability Reporting Platform

A web-based system for small and medium-sized companies to manage sustainability reporting, track emissions, and comply with regulations.

## Features

- **Dashboard**: Real-time metrics and emissions tracking
- **Data Entry**: Input sustainability data with automatic emissions calculations
- **Regulations**: Links to key standards (GHG Protocol, CSRD, TCFD, CDP, ISO 14064, SEC)
- **AI Forecasting**: Predict future emissions trends
- **Report Generation**: Create compliance reports

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the backend server:
```bash
npm run server
```

3. Start the frontend (in a new terminal):
```bash
npm run dev
```

4. Open http://localhost:3000

## Tech Stack

- Frontend: React + TypeScript + Vite
- Backend: Express + TypeScript
- Charts: Recharts
- Calculations: Custom emission factors based on GHG Protocol

## Next Steps

- Connect to a real database (PostgreSQL/MongoDB)
- Integrate AI/ML models for forecasting
- Add user authentication
- Implement PDF report generation
- Add data import/export features
