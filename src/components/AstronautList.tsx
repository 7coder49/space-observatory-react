'use client';

import { useEffect, useState } from 'react';
import { spaceApi } from '@/lib/api';
import { Users, User } from 'lucide-react';

export default function AstronautList() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchAstros = async () => {
      try {
        const { data } = await spaceApi.getAstronauts();
        setData(data);
      } catch (error) {
        console.error('Astronaut Fetch Error', error);
      }
    };
    fetchAstros();
  }, []);

  return (
    <div className="glass-card" style={{ gridColumn: 'span 6' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <Users size={20} color="#00f2ff" />
        <h3 style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>Personnel In Orbit</h3>
      </div>

      <div style={{ fontSize: '2rem', fontFamily: 'var(--font-mono)', color: '#00f2ff', marginBottom: '15px' }}>
        {data?.number || 0} <span style={{ fontSize: '1rem', color: '#94a3b8' }}>Humans</span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {data?.people?.map((person: any, idx: number) => (
          <div key={idx} style={{ 
            padding: '5px 12px', 
            background: 'rgba(0,242,255,0.05)', 
            border: '1px solid rgba(0,242,255,0.1)',
            borderRadius: '20px',
            fontSize: '0.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
          }}>
            <User size={12} /> {person.name}
          </div>
        ))}
      </div>
    </div>
  );
}
