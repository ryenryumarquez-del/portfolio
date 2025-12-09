import React from 'react';
import { motion } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';

const Window = ({ id, title, children, isOpen, onClose, zIndex, onFocus, x, y }) => {
  if (!isOpen) return null;

  return (
    <motion.div
      drag
      dragMomentum={false}
      initial={{ scale: 0, x: x || 100, y: y || 100 }}
      animate={{ scale: 1 }}
      onMouseDown={onFocus} 
      style={{
        position: 'absolute',
        zIndex: zIndex,
        width: 'min(90vw, 500px)',
        display: 'flex',
        flexDirection: 'column'
      }}
      className="outset-border"
    >
      {/* Title Bar */}
      <div 
        className="window-header" 
        style={{
          background: 'var(--win-blue)',
          padding: '4px 6px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          color: 'white',
          fontWeight: 'bold',
          cursor: 'default'
        }}
      >
        <span>{title}</span>
        <button 
          onClick={onClose}
          className="retro-btn"
          style={{ padding: '0 4px', fontSize: '12px' }}
        >
          <FaTimes />
        </button>
      </div>

      {/* Window Body */}
      <div style={{ padding: '15px', overflowY: 'auto', maxHeight: '70vh' }}>
        {children}
      </div>
    </motion.div>
  );
};

export default Window;