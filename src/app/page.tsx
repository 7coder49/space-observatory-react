import IssTracker from '@/components/IssTracker';
import AsteroidChart from '@/components/AsteroidChart';
import AiSummaryPanel from '@/components/AiSummaryPanel';
import MissionTimeline from '@/components/MissionTimeline';
import AstronautList from '@/components/AstronautList';
import MarsGallery from '@/components/MarsGallery';
import SolarAlertMonitor from '@/components/SolarAlertMonitor';

export default function Home() {
  return (
    <main style={{ padding: '40px 0' }}>
      <header style={{ marginBottom: '40px' }}>
        <h1 className="header-title">Live Space Data Observatory</h1>
        <div style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem', letterSpacing: '2px' }}>
          DEEP SPACE MONITORING STATION // SECTOR 7-G
        </div>
      </header>

      <div className="dashboard-grid">
        <AiSummaryPanel />
        <IssTracker />
        <AsteroidChart />
        <SolarAlertMonitor />
        <MissionTimeline />
        <AstronautList />
        <MarsGallery />
      </div>

      <footer style={{ marginTop: '60px', textAlign: 'center', padding: '40px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
          &copy; 2026 LIVE SPACE DATA OBSERVATORY | SYSTEM STATUS: <span style={{ color: 'var(--success)' }}>OPERATIONAL</span>
        </p>
      </footer>
    </main>
  );
}
