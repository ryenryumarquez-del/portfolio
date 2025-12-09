import React, { useState, useEffect, useRef } from 'react';
import Window from '../OS/Window';

const Winamp = (props) => {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'));

  useEffect(() => {
    const audio = audioRef.current;
    audio.loop = true;
    return () => audio.pause();
  }, []);

  const togglePlay = () => {
    if (playing) audioRef.current.pause();
    else audioRef.current.play();
    setPlaying(!playing);
  };

  return (
    <Window {...props} title="WINAMP" width={300}>
      <div style={{ background: '#222', color: '#0f0', padding: '10px', fontFamily: 'monospace' }}>
        <div style={{ background: '#000', padding: '5px', marginBottom: '10px', border: '1px solid #555' }}>
          {playing ? "01:23:45" : "00:00:00"} <span style={{float:'right'}}>128kbps</span>
        </div>
        <div style={{ display: 'flex', gap: '2px', height: '30px', alignItems: 'flex-end', marginBottom: '10px' }}>
          {[...Array(20)].map((_, i) => (
            <div key={i} style={{ 
              flex: 1, 
              background: '#0f0', 
              height: playing ? `${Math.random() * 100}%` : '5px',
              transition: 'height 0.1s' 
            }} />
          ))}
        </div>
        <div style={{ display: 'flex', gap: '5px' }}>
          <button className="retro-btn" onClick={() => audioRef.current.currentTime = 0}>|&lt;</button>
          <button className="retro-btn" onClick={togglePlay}>{playing ? '||' : '▶'}</button>
          <button className="retro-btn">■</button>
        </div>
      </div>
    </Window>
  );
};

export default Winamp;