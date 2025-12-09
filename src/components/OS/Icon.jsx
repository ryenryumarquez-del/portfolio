import React from 'react';

const Icon = ({ label, icon, onClick, onDoubleClick, selected, size = 'normal' }) => {
  const iconSize = size === 'large' ? '3.5rem' : '2.5rem';
  const width = size === 'large' ? '100px' : '80px';

  return (
    <div 
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        onDoubleClick();
      }}
      className={selected ? 'icon-selected' : ''}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        width: width, cursor: 'pointer', textAlign: 'center',
        color: 'white', textShadow: '1px 1px 0 #000', userSelect: 'none',
        margin: '10px'
      }}
    >
      <div style={{ fontSize: iconSize, marginBottom: '5px' }}>{icon}</div>
      <span style={{ 
        background: selected ? '#000080' : 'transparent', 
        fontSize: '0.85rem', padding: '0 2px',
        border: selected ? '1px dotted white' : 'none'
      }}>
        {label}
      </span>
    </div>
  );
};

export default Icon;