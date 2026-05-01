'use client';

import { Sun, AlertTriangle } from 'lucide-react';

export default function SolarAlertMonitor() {
  // Simulating live solar data for the dashboard
  const alerts = [
    { type: 'Flare', level: 'M-Class', status: 'Moderate', time: '2h ago' },
    { type: 'Geomagnetic', level: 'G1', status: 'Minor Storm', time: '5h ago' }
  ];

  return (
    <div className="glass-card" style={{ gridColumn: 'span 12' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
        <Sun size={20} color="#ffcc00" />
        <h3 style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>Solar Weather Notifications</h3>
      </div>

      <div style={{ display: 'flex', gap: '20px' }}>
        {alerts.map((alert, idx) => (
          <div key={idx} style={{ 
            flex: 1, 
            background: 'rgba(255, 204, 0, 0.05)', 
            border: '1px solid rgba(255, 204, 0, 0.2)',
            padding: '15px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <div style={{ fontSize: '0.7rem', color: '#ffcc00', textTransform: 'uppercase' }}>{alert.type} Alert</div>
              <div style={{ fontSize: '1.2rem', fontFamily: 'var(--font-mono)' }}>{alert.level}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.9rem' }}>{alert.status}</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Detected: {alert.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
