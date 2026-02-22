// Emission factors (kg CO2e per unit)
const EMISSION_FACTORS: Record<string, Record<string, number>> = {
  energy: {
    kWh: 0.5,    // Grid electricity
    MWh: 500
  },
  transport: {
    km: 0.21     // Average car
  },
  waste: {
    kg: 0.5      // Landfill waste
  },
  water: {
    m3: 0.34     // Water treatment
  }
};

export const calculateEmissions = (category: string, value: number, unit: string) => {
  const factor = EMISSION_FACTORS[category]?.[unit] || 0;
  const co2e = value * factor;
  
  return {
    co2e,
    category,
    value,
    unit,
    factor
  };
};

export const calculateScope1 = (data: any[]) => {
  return data.filter(d => d.scope === 1).reduce((sum, d) => sum + d.emissions, 0);
};

export const calculateScope2 = (data: any[]) => {
  return data.filter(d => d.scope === 2).reduce((sum, d) => sum + d.emissions, 0);
};

export const calculateScope3 = (data: any[]) => {
  return data.filter(d => d.scope === 3).reduce((sum, d) => sum + d.emissions, 0);
};
