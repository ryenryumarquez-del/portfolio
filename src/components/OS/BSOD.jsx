import React, { useEffect } from 'react';

const BSOD = ({ onRestart }) => {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') onRestart();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onRestart]);

  return (
    <div style={{ 
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', 
      background: '#0000AA', color: 'white', fontFamily: 'Fixedsys, monospace',
      padding: '50px', zIndex: 999999, cursor: 'none'
    }}>
      <div style={{ background: '#fff', color: '#0000AA', display: 'inline-block', padding: '0 5px', marginBottom: '20px' }}>Windows</div>
      <p>A fatal exception 0E has occurred at 0028:C0011E36 in VXD VMM(01) + 00010E36.</p>
      <p>The current application will be terminated.</p>
      <p style={{ marginTop: '30px' }}>* Press any key to terminate the current application.</p>
      <p>* Press CTRL+ALT+DEL again to restart your computer. You will lose any unsaved information in all applications.</p>
      <p style={{ marginTop: '30px', textAlign: 'center' }}>Press any key to continue _</p>
    </div>
  );
};

export default BSOD;