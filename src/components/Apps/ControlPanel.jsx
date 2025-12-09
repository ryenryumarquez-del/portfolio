import React from 'react';
import Window from '../OS/Window';

const wallpapers = [
  { name: 'Clouds', url: '/wallpaper.jpg' }, 
  { name: 'Classic Teal', url: '', color: '#008080' },
  { name: 'Matrix', url: 'https://media.giphy.com/media/26tn33aiTi1jkl6H6/giphy.gif' },
  { name: 'Bliss', url: 'https://upload.wikimedia.org/wikipedia/en/7/7d/Bliss.png' },
  { name: 'Default', url: '/wallpaper.png' }
];

const ControlPanel = ({ setBg, ...props }) => {
  return (
    <Window {...props} title="Control Panel">
      <div style={{ padding: '15px' }}>
        <h4>Display Properties</h4>
        <div className="inset-border" style={{ padding: '10px', background: 'white' }}>
          <p>Select a background wallpaper:</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {wallpapers.map(wp => (
              <button 
                key={wp.name}
                className="retro-btn"
                onClick={() => setBg(wp)}
                style={{ padding: '10px' }}
              >
                {wp.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Window>
  );
};

export default ControlPanel;