'use client';

import { useEffect, useState } from 'react';
import { spaceApi } from '@/lib/api';
import { Rocket, CheckCircle, XCircle } from 'lucide-react';

export default function MissionTimeline() {
  const [missions, setMissions] = useState<any[]>([]);

  useEffect(() => {
    const fetchMissions = async () => {
      try {
        const { data } = await spaceApi.getMissions();
        setMissions(data);
      } catch (error) {
        console.error('Mission Fetch Error', error);
      }
    };
    fetchMissions();
  }, []);

  return (
    <div className="glass-card" style={{ gridColumn: 'span 6' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <Rocket size={20} color="#7000ff" />
        <h3 style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>Orbital Mission Logs</h3>
      </div>

      <div style={{ maxHeight: '400px', overflowY: 'auto', paddingRight: '10px' }}>
        {missions.map((mission, idx) => (
          <div key={idx} style={{ 
            padding: '15px', 
            borderBottom: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            alignItems: 'center',
            gap: '15px'
          }}>
            <img src={mission.patchImageUrl || 'https://via.placeholder.com/40'} alt="patch" style={{ width: '40px', height: '40px' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{mission.missionName}</div>
              <div className="stat-label" style={{ fontSize: '0.7rem' }}>Rocket: {mission.rocketId}</div>
            </div>
            {mission.success ? <CheckCircle color="#00ff88" size={16} /> : <XCircle color="#ff4d4d" size={16} />}
          </div>
        ))}
      </div>
    </div>
  );
}
