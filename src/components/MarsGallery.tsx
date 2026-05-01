'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Camera, Search } from 'lucide-react';

export default function MarsGallery() {
  const [photos, setPhotos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMars = async () => {
      try {
        // Fetching directly from NASA for the gallery to show high-res images
        const { data } = await axios.get(`https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/latest_photos?api_key=DEMO_KEY`);
        setPhotos(data.latest_photos.slice(0, 4));
        setLoading(false);
      } catch (error) {
        console.error('Mars Fetch Error', error);
        setLoading(false);
      }
    };
    fetchMars();
  }, []);

  return (
    <div className="glass-card" style={{ gridColumn: 'span 12' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <Camera size={20} color="#ff7e5f" />
        <h3 style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>Latest Mars Rover Imagery</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }}>
        {loading ? (
          <div style={{ gridColumn: 'span 4', textAlign: 'center', padding: '40px', color: '#94a3b8' }}>Scanning Martian Surface...</div>
        ) : (
          photos.map((photo, idx) => (
            <div key={idx} style={{ position: 'relative', overflow: 'hidden', borderRadius: '4px' }}>
              <img 
                src={photo.img_src} 
                alt="Mars" 
                style={{ width: '100%', height: '200px', objectFit: 'cover', border: '1px solid rgba(255,255,255,0.1)' }} 
              />
              <div style={{ 
                position: 'absolute', 
                bottom: 0, 
                left: 0, 
                right: 0, 
                background: 'rgba(0,0,0,0.7)', 
                padding: '5px', 
                fontSize: '0.6rem',
                color: '#ff7e5f'
              }}>
                {photo.rover.name} | Sol {photo.sol} | {photo.camera.full_name}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
