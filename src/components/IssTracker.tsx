'use client';

import { useEffect, useState } from 'react';
import { spaceApi } from '@/lib/api';
import { Globe, Navigation, Wind } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function IssTracker() {
  const [history, setHistory] = useState<any[]>([]);
  const [current, setCurrent] = useState<any>(null);

  useEffect(() => {
    const fetchIss = async () => {
      try {
        const { data } = await spaceApi.getIssHistory();
        setHistory(data.reverse());
        setCurrent(data[data.length - 1]);
      } catch (error) {
        console.error('ISS Fetch Error', error);
      }
    };

    fetchIss();
    const interval = setInterval(fetchIss, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card" style={{ gridColumn: 'span 8', minHeight: '400px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Globe size={20} color="#00f2ff" />
          <h3 style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>ISS Live Orbital Path</h3>
        </div>
        <div className="live-indicator"></div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '30px' }}>
        <div className="glass-card" style={{ background: 'rgba(0,0,0,0.3)', padding: '15px' }}>
          <div className="stat-label">Latitude</div>
          <div className="stat-value">{current?.latitude?.toFixed(4) || '---'}°</div>
        </div>
        <div className="glass-card" style={{ background: 'rgba(0,0,0,0.3)', padding: '15px' }}>
          <div className="stat-label">Longitude</div>
          <div className="stat-value">{current?.longitude?.toFixed(4) || '---'}°</div>
        </div>
        <div className="glass-card" style={{ background: 'rgba(0,0,0,0.3)', padding: '15px' }}>
          <div className="stat-label">Orbital Speed</div>
          <div className="stat-value">{current?.speed?.toLocaleString() || '27,600'} km/h</div>
        </div>
      </div>

      <div style={{ height: '200px', width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history}>
            <XAxis dataKey="timestamp" hide />
            <YAxis hide domain={['auto', 'auto']} />
            <Tooltip 
              contentStyle={{ background: '#05070a', border: '1px solid #00f2ff', color: '#e0e6ed' }}
              itemStyle={{ color: '#00f2ff' }}
            />
            <Line 
              type="monotone" 
              dataKey="speed" 
              stroke="#00f2ff" 
              strokeWidth={2} 
              dot={false}
              animationDuration={1000}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
