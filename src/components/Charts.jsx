import React from 'react';
import { useEco } from '../context/EcoContext';
import { 
  ResponsiveContainer, PieChart, Pie, Cell, 
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, 
  LineChart, Line, CartesianGrid 
} from 'recharts';

export default function Charts() {
  const { currentFootprint, history } = useEco();

  // 1. Data for Pie Chart
  const pieData = currentFootprint ? [
    { name: 'Transport', value: currentFootprint.transport, color: '#3B82F6' }, // Blue
    { name: 'Electricity', value: currentFootprint.electricity, color: '#F59E0B' }, // Amber
    { name: 'Diet/Food', value: currentFootprint.food, color: '#EF4444' }, // Red
    { name: 'Plastic Waste', value: currentFootprint.waste, color: '#8B5CF6' } // Purple
  ] : [];

  // 2. Data for Bar & Line Charts (Monthly timeline mapped from history)
  const formatHistoryData = () => {
    if (!history || history.length === 0) return [];
    
    // Sort history chronologically
    const sorted = [...history].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    
    return sorted.map((entry) => {
      const date = new Date(entry.timestamp);
      const label = date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      return {
        month: label,
        total: Math.round(entry.total / 1000 * 100) / 100, // convert to Tons
        transport: Math.round(entry.transport / 1000 * 100) / 100,
        electricity: Math.round(entry.electricity / 1000 * 100) / 100,
        food: Math.round(entry.food / 1000 * 100) / 100,
        waste: Math.round(entry.waste / 1000 * 100) / 100
      };
    });
  };

  const timelineData = formatHistoryData();

  // Custom tooltips matching system aesthetics
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card-light border border-border-light p-3.5 rounded-xl shadow-eco text-xs space-y-1">
          <p className="font-bold text-text-dark">{label}</p>
          {payload.map((item, idx) => (
            <p key={idx} style={{ color: item.color || item.fill }} className="font-semibold">
              {item.name}: {item.value} Tons CO₂/yr
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
      
      {/* Pie Chart: Contributions Breakdown */}
      <div className="lg:col-span-5 bg-card-light border border-border-light rounded-card p-6 shadow-eco space-y-4 hover-card">
        <div>
          <h3 className="text-base font-bold text-text-dark font-display">Category Share</h3>
          <p className="text-xs text-text-muted">Distribution of your annual carbon footprint outputs.</p>
        </div>
        
        <div className="h-64 flex items-center justify-center">
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`${value.toLocaleString()} kg CO₂`, 'Emission']}
                  contentStyle={{ background: 'var(--card-light)', borderRadius: '12px', border: '1px solid var(--border-light)', color: 'var(--text-dark)' }}
                />
                <Legend 
                  verticalAlign="bottom" 
                  height={36} 
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-dark)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-sm text-text-muted">No footprint data to display. Please complete the Calculator.</div>
          )}
        </div>
      </div>

      {/* Bar Chart: Category Timeline Comparison */}
      <div className="lg:col-span-7 bg-card-light border border-border-light rounded-card p-6 shadow-eco space-y-4 hover-card">
        <div>
          <h3 className="text-base font-bold text-text-dark font-display">Historical Comparison</h3>
          <p className="text-xs text-text-muted">Visual logs tracking carbon footprint components over logged intervals (in Tons CO₂/year).</p>
        </div>
        
        <div className="h-64">
          {timelineData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                <XAxis 
                  dataKey="month" 
                  stroke="var(--text-muted)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="var(--text-muted)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  unit="T"
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="top" 
                  height={36}
                  iconType="rect"
                  iconSize={8}
                  wrapperStyle={{ fontSize: '10px', fontWeight: '500', color: 'var(--text-dark)' }}
                />
                <Bar dataKey="transport" name="Transport" stackId="a" fill="#3B82F6" />
                <Bar dataKey="electricity" name="Electricity" stackId="a" fill="#F59E0B" />
                <Bar dataKey="food" name="Diet/Food" stackId="a" fill="#EF4444" />
                <Bar dataKey="waste" name="Waste" stackId="a" fill="#8B5CF6" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-sm text-text-muted">No logs generated. Save an entry.</div>
          )}
        </div>
      </div>

      {/* Line Chart: Progress Trajectory over Time */}
      <div className="lg:col-span-12 bg-card-light border border-border-light rounded-card p-6 shadow-eco space-y-4 hover-card">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-base font-bold text-text-dark font-display">Carbon Footprint Reduction Curve</h3>
            <p className="text-xs text-text-muted">Track your carbon reduction achievements toward the 2.0-ton target.</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-primary bg-accent-light px-2.5 py-1 rounded-full border border-primary/15">
            <span>Target: 2.0 Tons</span>
          </div>
        </div>

        <div className="h-64">
          {timelineData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                <XAxis 
                  dataKey="month" 
                  stroke="var(--text-muted)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="var(--text-muted)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  unit="T"
                />
                <Tooltip 
                  formatter={(value) => [`${value} Tons CO₂/yr`, 'Total Emission']}
                  contentStyle={{ background: 'var(--card-light)', border: '1px solid var(--border-light)', color: 'var(--text-dark)', borderRadius: '12px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="total" 
                  name="Your Carbon Level" 
                  stroke="#10B981" // Emerald 500
                  strokeWidth={3} 
                  dot={{ r: 4, strokeWidth: 2 }} 
                  activeDot={{ r: 6 }} 
                />
                {/* IPCC target threshold reference line */}
                <Line 
                  type="monotone" 
                  dataKey={() => 2.0}
                  name="IPCC Target Threshold" 
                  stroke="#EF4444" 
                  strokeDasharray="5 5" 
                  strokeWidth={1.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-sm text-text-muted">No timeline trends to display yet.</div>
          )}
        </div>
      </div>

    </div>
  );
}
