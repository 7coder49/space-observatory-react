'use client';

import { useEffect, useState } from 'react';
import { spaceApi } from '@/lib/api';
import { ShieldAlert, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function AsteroidChart() {
  const [asteroids, setAsteroids] = useState<any[]>([]);

  useEffect(() => {
    const fetchAsteroids = async () => {
      try {
        const { data } = await spaceApi.getAsteroids();
        setAsteroids(data.slice(0, 8)); // Top 8 risky
      } catch (error) {
        console.error('Asteroid Fetch Error', error);
      }
    };

    fetchAsteroids();
  }, []);

  return (
    <div className="glass-card" style={{ gridColumn: 'span 4' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <ShieldAlert size={20} color="#ff4d4d" />
        <h3 style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>NEO Risk Monitor</h3>
      </div>

      <div style={{ height: '300px', width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={asteroids} layout="vertical">
            <XAxis type="number" hide />
            <YAxis dataKey="name" type="category" width={80} style={{ fontSize: '10px', fill: '#94a3b8' }} />
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
              contentStyle={{ background: '#05070a', border: '1px solid #ff4d4d' }}
            />
            <Bar dataKey="hazardScore" radius={[0, 4, 4, 0]}>
              {asteroids.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.potentiallyHazardous ? '#ff4d4d' : '#00f2ff'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ marginTop: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#94a3b8' }}>
          <span>Detected: {asteroids.length} Objects</span>
          <span style={{ color: '#ff4d4d' }}>Alert Level: High</span>
        </div>
      </div>
    </div>
  );
}
