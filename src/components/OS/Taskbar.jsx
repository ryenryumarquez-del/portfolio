import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWindows } from 'react-icons/fa';

const Taskbar = ({ openWindows }) => {
  const [showStart, setShowStart] = useState(false);

  return (
    <div 
      className="outset-border"
      style={{
        position: 'fixed',
        bottom: 0, left: 0, right: 0,
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        padding: '2px 4px',
        zIndex: 9999,
        gap: '5px'
      }}
    >
      {/* Start Button */}
      <div style={{ position: 'relative' }}>
        <button 
          className="retro-btn" 
          onClick={() => setShowStart(!showStart)}
          style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '5px 10px' }}
        >
          <FaWindows /> Start
        </button>

        {/* Start Menu Popup */}
        {showStart && (
          <div className="outset-border" style={{
            position: 'absolute', bottom: '45px', left: 0, width: '200px',
            background: 'var(--win-gray)', padding: '5px'
          }}>
            <div style={{ 
              background: 'linear-gradient(to bottom, #000080, #1084d0)', 
              color: 'white', padding: '5px 10px', marginBottom: '5px', fontWeight: 'bold' 
            }}>
              Supabase OS 95
            </div>
            <Link to="/admin" className="retro-btn" style={{ display: 'block', textDecoration: 'none', color: 'black', textAlign: 'center' }}>
              System Admin (CMS)
            </Link>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="inset-border" style={{ height: '25px', width: '2px', margin: '0 5px' }}></div>

      {/* Open Tabs */}
      {openWindows.map(id => (
        <div key={id} className="inset-border" style={{ 
          padding: '5px 15px', background: '#e0e0e0', fontWeight: 'bold', textTransform: 'capitalize' 
        }}>
          {id}
        </div>
      ))}
      
      {/* Clock (Right side) */}
      <div className="inset-border" style={{ marginLeft: 'auto', padding: '5px 15px' }}>
        {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
      </div>
    </div>
  );
};

export default Taskbar;