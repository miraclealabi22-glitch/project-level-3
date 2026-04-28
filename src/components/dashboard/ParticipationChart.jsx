import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { time: '08:00', total: 40, active: 30 },
  { time: '10:00', total: 60, active: 45 },
  { time: '12:00', total: 80, active: 70 },
  { time: '14:00', total: 70, active: 55 },
  { time: '16:00', total: 45, active: 35 },
  { time: '18:00', total: 30, active: 20 },
];

const ParticipationChart = () => {
  return (
    <div className="card-custom h-100">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="fw-bold mb-0" style={{ color: '#162E93' }}>Real-time Participation</h5>
        <div className="d-flex align-items-center gap-2">
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#2F2FE4' }}></div>
          <small className="text-uppercase text-muted fw-bold" style={{ fontSize: '10px' }}>Voting Active</small>
        </div>
      </div>
      
      <div style={{ width: '100%', height: '250px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis 
              dataKey="time" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 500 }}
              dy={10}
            />
            <Tooltip 
              cursor={{ fill: 'transparent' }} 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
            />
            {/* Background Bars */}
            <Bar dataKey="total" fill="#EEF2FF" radius={[4, 4, 0, 0]} barSize={40} />
            {/* Foreground Bars */}
            <Bar dataKey="active" fill="#2F2FE4" radius={[4, 4, 0, 0]} barSize={40} style={{ transform: 'translateY(-100%)' }}>
               {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === 2 ? '#2F2FE4' : '#162E93'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ParticipationChart;
