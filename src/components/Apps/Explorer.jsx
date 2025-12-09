import React from 'react';
import Window from '../OS/Window';

const Explorer = ({ url, ...props }) => {
  
  const displayUrl = url || 'https://en.wikipedia.org/wiki/Main_Page';

  return (
    <Window 
      {...props} 
      title="Internet Explorer 5" 
      width={600} 
    >
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        height: '400px', 
        background: '#e0e0e0',
        border: '2px solid #808080'
      }}>
        
        {/* TOOLBAR */}
        <div style={{ display: 'flex', gap: '5px', padding: '5px', borderBottom: '1px solid #888', alignItems: 'center' }}>
          <span style={{ fontSize: '12px' }}>Address:</span>
          <input 
            type="text" 
            value={displayUrl} 
            readOnly 
            className="inset-border"
            style={{ flex: 1, padding: '2px', fontFamily: 'Arial', fontSize: '13px' }} 
          />
          <button className="retro-btn">Go</button>
        </div>
        
        {/* WEB VIEW */}
        <div style={{ flex: 1, position: 'relative', background: 'white' }}>
            <iframe 
            src={displayUrl} 
            style={{ 
                width: '100%', 
                height: '100%', 
                border: 'none',
                display: 'block'
            }} 
            title="Project Preview"
            />
            {/* Blocking overlay for dragging so iframe doesn't capture mouse events */}
             <div className="iframe-shield" style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'none'
            }}></div>
        </div>

        {/* STATUS BAR */}
        <div style={{ padding: '2px 5px', fontSize: '11px', borderTop: '1px solid #888', color: '#666' }}>
          Done
        </div>
      </div>
    </Window>
  );
};

export default Explorer;