import React, { useEffect, useState } from 'react';

const BootSequence = ({ onComplete }) => {
  const [lines, setLines] = useState([
    "BIOS Date 01/15/95 14:23:11 Ver: 1.02",
    "CPU: Intel 486DX2, 66 MHz",
    "640K RAM System... OK",
  ]);

  useEffect(() => {
    const sequence = [
      { text: "Video Adapter Initialized...", delay: 800 },
      { text: "Mouse Driver Installed.", delay: 1500 },
      { text: "Loading OS...", delay: 2500 },
      { text: "Starting ReactOS...", delay: 3500 },
    ];

    let timeouts = [];

    sequence.forEach(({ text, delay }) => {
      const id = setTimeout(() => {
        setLines(prev => [...prev, text]);
      }, delay);
      timeouts.push(id);
    });

    // Finish boot sequence
    const finishId = setTimeout(() => {
      onComplete();
    }, 4500);
    timeouts.push(finishId);

    return () => timeouts.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div style={{ background: 'black', height: '100vh', width: '100vw', cursor: 'none' }}>
      <div className="bios-text">
        <div style={{ marginBottom: '20px' }}>AWARD MODULAR BIOS v4.51PG, An Energy Star Ally</div>
        <div style={{ marginBottom: '20px' }}>Copyright (C) 1984-95, Award Software, Inc.</div>
        
        {lines.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
        
        <div className="blink" style={{ marginTop: '20px' }}>_</div>
      </div>
    </div>
  );
};

export default BootSequence;