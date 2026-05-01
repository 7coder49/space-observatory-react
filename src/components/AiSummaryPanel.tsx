'use client';

import { useEffect, useState } from 'react';
import { spaceApi } from '@/lib/api';
import { Terminal, Cpu } from 'lucide-react';

export default function AiSummaryPanel() {
  const [summary, setSummary] = useState('Initializing AI neural links...');

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const { data } = await spaceApi.getAiSummary();
        setSummary(data.summary);
      } catch (error) {
        setSummary('Failed to connect to Mission Control intelligence.');
      }
    };

    fetchSummary();
    const interval = setInterval(fetchSummary, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card" style={{ gridColumn: 'span 12' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
        <Cpu size={20} color="#00f2ff" />
        <h3 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem' }}>AI Mission Intelligence</h3>
      </div>
      <div style={{ display: 'flex', gap: '15px' }}>
        <Terminal size={40} color="rgba(0, 242, 255, 0.2)" />
        <p style={{ 
          fontFamily: 'var(--font-mono)', 
          fontSize: '1rem', 
          lineHeight: '1.6',
          color: '#a5f3fc',
          borderLeft: '2px solid var(--accent-blue)',
          paddingLeft: '15px'
        }}>
          {summary}
        </p>
      </div>
    </div>
  );
}
